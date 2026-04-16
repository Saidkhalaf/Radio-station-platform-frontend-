import axios, { AxiosError } from "axios";
import type {
    Episode,
    Show,
    StrapiCollectionResponse,
    StrapiSingleResponse,
} from "../models/content";

const API_URL = import.meta.env.VITE_STRAPI_URL?.replace(/\/$/, "") || "http://localhost:1337";

function unwrapStrapiEntity<T>(value: any): T | null {
    if (!value) return null;

    if (Array.isArray(value)) {
        return (value[0] ?? null) as T | null;
    }

    if ("data" in value) {
        return unwrapStrapiEntity<T>(value.data);
    }

    if ("attributes" in value && value.attributes) {
        return {
            ...(value.attributes as object),
            id: value.id ?? (value.attributes as any).id,
        } as T;
    }

    return value as T;
}

function unwrapStrapiCollection<T>(value: any): T[] {
    if (!value) return [];

    if (Array.isArray(value)) {
        return value
            .map((item) => unwrapStrapiEntity<T>(item))
            .filter((item): item is T => item !== null);
    }

    if ("data" in value) {
        return unwrapStrapiCollection<T>(value.data);
    }

    const entity = unwrapStrapiEntity<T>(value);
    return entity ? [entity] : [];
}

function normalizeMediaLink(mediaLink: any) {
    const normalizedMediaLink = unwrapStrapiEntity<any>(mediaLink);
    if (!normalizedMediaLink) return null;

    const rawUrl = normalizedMediaLink.url;
    const resolvedUrl =
        typeof rawUrl === "string"
            ? rawUrl
            : rawUrl?.url || null;

    return {
        ...normalizedMediaLink,
        url: resolvedUrl,
        Title: normalizedMediaLink.Title || rawUrl?.oembed?.title || null,
    };
}

async function fetchMediaLinksForEpisode(
    client: ReturnType<typeof createContentClient>,
    episode: { id?: number | string; documentId?: string | null }
) {
    const queryAttempts: Array<Record<string, string | number>> = [];

    if (episode.documentId) {
        queryAttempts.push({
            "filters[episode][documentId][$eq]": episode.documentId,
        });
    }

    if (episode.id) {
        queryAttempts.push({
            "filters[episode][id][$eq]": episode.id,
        });
    }

    for (const params of queryAttempts) {
        try {
            const response = await client.get("/api/media-links", { params });
            const mediaLinks = unwrapStrapiCollection<any>(response.data?.data ?? response.data)
                .map((mediaLink) => normalizeMediaLink(mediaLink))
                .filter((mediaLink): mediaLink is NonNullable<typeof mediaLink> => mediaLink !== null);

            if (mediaLinks.length > 0) {
                return mediaLinks;
            }
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 403) {
                return [];
            }

            throw error;
        }
    }

    return [];
}

function createContentClient(token: string | null) {
    console.log(token)
    const headers: Record<string, string> = {
        "Content-Type": "application/json",
    };

    if (token && token.trim().length > 0) {
        headers.Authorization = `Bearer ${token}`;
    }

    return axios.create({
        baseURL: API_URL,
        headers,
    });
}

function extractErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{
            error?: { message?: string };
            message?: string;
            details?: string;
        }>;

        return (
            axiosError.response?.data?.error?.message ||
            axiosError.response?.data?.message ||
            axiosError.response?.data?.details ||
            axiosError.message ||
            "Something went wrong. Please try again."
        );
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "An unexpected error occurred";
}

/**
 * Fetch all shows
 */
export async function fetchShows(token: string| null): Promise<Show[]> {
    try {
        const client = createContentClient(token);
        
        const response = await client.get<StrapiCollectionResponse<Show>>(
            "/api/shows?populate=Image&sort[0]=createdAt:desc"
        );

        const shows = response.data?.data || [];
        
        return shows.map((show: any) => {
            // Strapi v5 returns data directly without attributes wrapper
            // Extract image URL from media field
            let imageUrl = null;
            if (show.Image) {
                // Media field can be object or array
                const imageData = Array.isArray(show.Image) ? show.Image[0] : show.Image;
                imageUrl = imageData?.url || null;
                
                // If relative URL, prepend API base URL
                if (imageUrl && !imageUrl.startsWith('http')) {
                    imageUrl = `${API_URL}${imageUrl}`;
                }
            }
            
            return {
                id: show.id || 0,
                documentId: show.documentId,
                Title: show.Title,
                title: show.Title, // alias for backward compatibility
                Description: show.Description,
                description: show.Description, // alias for backward compatibility
                artists: show.artists,
                cover_image: imageUrl,
                Start: show.Start,
                start: show.Start, // alias for backward compatibility
                Ends: show.Ends,
                ends: show.Ends, // alias for backward compatibility
                createdAt: show.createdAt,
                updatedAt: show.updatedAt,
                publishedAt: show.publishedAt,
            } as Show;
        });
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}

/**
 * Fetch a single show with its episodes and optionally tracklists populated
 */
export async function fetchShowWithEpisodes(
    token: string | null,
    showId: string,
    includeTracklists: boolean = true
): Promise<Show | null> {
    try {
        const client = createContentClient(token);
        
        // Build params based on whether tracklists should be included
        const params: any = {
            'populate[Image]': true,
            'populate[episodes][populate][0]': 'Image'
        };
        
        if (includeTracklists) {
            params['populate[episodes][populate][1]'] = 'track_id.tracklist_items';
        }
        
        // Populate episodes with their track and tracklist items
        const response = await client.get<StrapiSingleResponse<Show>>(
            `/api/shows/${showId}`,
            { params }
        );

        const show = response.data?.data;
        
        if (!show) return null;
        
        // Extract image URL from media field
        let imageUrl = null;
        if ((show as any).Image) {
            const imageData = Array.isArray((show as any).Image) 
                ? (show as any).Image[0] 
                : (show as any).Image;
            imageUrl = imageData?.url || null;
            
            // If relative URL, prepend API base URL
            if (imageUrl && !imageUrl.startsWith('http')) {
                imageUrl = `${API_URL}${imageUrl}`;
            }
        }
        
        // Process episodes
        const episodes = (show as any).episodes?.map((episode: any) => {
            // Extract episode image
            let episodeImageUrl = null;
            if (episode.Image) {
                const episodeImageData = Array.isArray(episode.Image) 
                    ? episode.Image[0] 
                    : episode.Image;
                episodeImageUrl = episodeImageData?.url || null;
                
                if (episodeImageUrl && !episodeImageUrl.startsWith('http')) {
                    episodeImageUrl = `${API_URL}${episodeImageUrl}`;
                }
            }
            
            // Use show image as fallback if episode has no image
            const finalImageUrl = episodeImageUrl || imageUrl;
            
            return {
                id: episode.id,
                documentId: episode.documentId,
                Title: episode.Title,
                Description: episode.Description,
                StartTime: episode.StartTime,
                EndTime: episode.EndTime,
                cover_image: finalImageUrl,
                track_id: episode.track_id,
                createdAt: episode.createdAt,
                updatedAt: episode.updatedAt,
                publishedAt: episode.publishedAt,
            };
        }) || [];
        
        // Sort episodes by StartTime descending (most recent first)
        episodes.sort((a: any, b: any) => {
            const dateA = a.StartTime ? new Date(a.StartTime).getTime() : 0;
            const dateB = b.StartTime ? new Date(b.StartTime).getTime() : 0;
            return dateB - dateA;
        });
        
        return {
            id: show.id || 0,
            documentId: (show as any).documentId,
            Title: (show as any).Title,
            title: (show as any).Title, // alias
            Description: (show as any).Description,
            description: (show as any).Description, // alias
            artists: (show as any).artists,
            cover_image: imageUrl,
            Start: (show as any).Start,
            start: (show as any).Start, // alias
            Ends: (show as any).Ends,
            ends: (show as any).Ends, // alias
            episodes: episodes,
            createdAt: (show as any).createdAt,
            updatedAt: (show as any).updatedAt,
            publishedAt: (show as any).publishedAt,
        } as Show;
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}

/**
 * Fetch a single episode with its track and tracklist items populated
 */
export async function fetchEpisodeWithTracks(
    token: string | null,
    episodeId: string,
    includeTracklists: boolean = true
): Promise<Episode | null> {
    try {
        const client = createContentClient(token);
        
        const params: any = {
            "populate[0]": "Image",
            "populate[1]": "showId.Image",
            "populate[2]": "media_links",
        };
        
        if (includeTracklists) {
            params["populate[3]"] = "track_id.tracklist_items";
        }
        
        const response = await client.get<StrapiSingleResponse<Episode>>(
            `/api/episodes/${episodeId}`,
            { params }
        );

        const episode = response.data?.data;
        
        if (!episode) return null;
        
        const normalizedEpisode = unwrapStrapiEntity<any>(episode);
        if (!normalizedEpisode) return null;

        // Extract episode image
        let episodeImageUrl = null;
        if (normalizedEpisode.Image) {
            const episodeImageData = unwrapStrapiEntity<any>(normalizedEpisode.Image);
            episodeImageUrl = episodeImageData?.url || null;
            
            if (episodeImageUrl && !episodeImageUrl.startsWith('http')) {
                episodeImageUrl = `${API_URL}${episodeImageUrl}`;
            }
        }
        
        // Extract show image as fallback
        let showImageUrl = null;
        const normalizedShow = unwrapStrapiEntity<any>(normalizedEpisode.showId);
        if (normalizedShow?.Image) {
            const showImageData = unwrapStrapiEntity<any>(normalizedShow.Image);
            showImageUrl = showImageData?.url || null;
            
            if (showImageUrl && !showImageUrl.startsWith('http')) {
                showImageUrl = `${API_URL}${showImageUrl}`;
            }
        }

        const normalizedTrack = unwrapStrapiEntity<any>(normalizedEpisode.track_id);
        if (normalizedTrack?.tracklist_items) {
            normalizedTrack.tracklist_items = unwrapStrapiCollection(normalizedTrack.tracklist_items);
        }

        let mediaLinks = unwrapStrapiCollection<any>(normalizedEpisode.media_links)
            .map((mediaLink) => normalizeMediaLink(mediaLink))
            .filter((mediaLink): mediaLink is NonNullable<typeof mediaLink> => mediaLink !== null);

        if (mediaLinks.length === 0) {
            mediaLinks = await fetchMediaLinksForEpisode(client, {
                id: normalizedEpisode.id,
                documentId: normalizedEpisode.documentId,
            });
        }
        
        // Use episode image if available, otherwise use show image
        const finalImageUrl = episodeImageUrl || showImageUrl;
        
        return {
            id: normalizedEpisode.id || 0,
            documentId: normalizedEpisode.documentId,
            Title: normalizedEpisode.Title,
            Description: normalizedEpisode.Description,
            StartTime: normalizedEpisode.StartTime,
            EndTime: normalizedEpisode.EndTime,
            cover_image: finalImageUrl,
            track_id: normalizedTrack,
            media_links: mediaLinks,
            createdAt: normalizedEpisode.createdAt,
            updatedAt: normalizedEpisode.updatedAt,
            publishedAt: normalizedEpisode.publishedAt,
        } as Episode;
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}

/**
 * Fetch all episodes with their tracks populated
 */
export async function fetchEpisodesWithTracks(token: string): Promise<Episode[]> {
    try {
        const client = createContentClient(token);
        
        const response = await client.get<StrapiCollectionResponse<Episode>>(
            "/api/episodes?populate=tracks&sort[0]=air_date:desc"
        );

        const episodes = response.data?.data || [];
        
        return episodes.map((episode) => {
            if ("attributes" in episode && episode.attributes) {
                return {
                    ...episode.attributes,
                    id: episode.id || episode.attributes.id || 0,
                };
            }
            return episode as Episode;
        });
    } catch (error) {
        throw new Error(extractErrorMessage(error));
    }
}
