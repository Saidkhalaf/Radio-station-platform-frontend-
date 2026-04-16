// Content models for Shows, Episodes, and Tracks

export interface MediaLink {
    id: number | string;
    documentId?: string | null;
    Type?: "youtube" | "mixcloud" | "soundcloud" | "vimeo" | "spotify" | null;
    url?:
        | string
        | {
              url?: string | null;
              oembed?: {
                  title?: string | null;
                  thumbnail_url?: string | null;
              } | null;
          }
        | null;
    Title?: string | null;
    createdAt?: string | null;
    updatedAt?: string | null;
}

export interface TracklistItem {
    id: number | string;
    documentId?: string | null;
    Order?: number | null;
    Title?: string | null;
    Artist?: string | null;
    Album?: string | null;
    Player?: number | null;
    Source?: string | null;
    Started?: string | null;
    Stopped?: string | null;
    PlayTime?: number | null;
    createdAt?: string | null;
    updatedAt?: string | null;
}

export interface Track {
    id: number | string;
    documentId?: string | null;
    Title?: string | null;
    tracklist_items?: TracklistItem[] | null;
    createdAt?: string | null;
    updatedAt?: string | null;
}

export interface Episode {
    id: number | string;
    documentId?: string | null;
    Title?: string | null;
    Description?: string | null;
    StartTime?: string | null;
    EndTime?: string | null;
    Image?: string | null;
    cover_image?: string | null;
    track_id?: Track | null;
    media_links?: MediaLink[] | null;
    createdAt?: string | null;
    updatedAt?: string | null;
    publishedAt?: string | null;
}

export interface Show {
    id: number | string;
    documentId?: string | null;
    Title?: string | null;
    title?: string | null; // alias for backward compatibility
    Description?: string | null;
    description?: string | null; // alias for backward compatibility
    artists?: string | null;
    cover_image?: string | null;
    Start?: string | null;
    start?: string | null; // alias for backward compatibility
    Ends?: string | null;
    ends?: string | null; // alias for backward compatibility
    episodes?: Episode[] | null;
    createdAt?: string | null;
    updatedAt?: string | null;
    publishedAt?: string | null;
}

export interface StrapiEntry<T> {
    id?: number | string;
    attributes?: T;
}

export interface StrapiCollectionResponse<T> {
    data?: Array<T | StrapiEntry<T>>;
    meta?: {
        pagination?: {
            page?: number;
            pageSize?: number;
            pageCount?: number;
            total?: number;
        };
    };
}

export interface StrapiSingleResponse<T> {
    data?: T | StrapiEntry<T> | null;
}
