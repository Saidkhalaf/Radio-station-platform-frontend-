// src/lib/strapiAuth.ts
const STRAPI_URL =
    import.meta.env.VITE_STRAPI_URL?.replace(/\/$/, "") || "http://localhost:1337";

const TOKEN_KEY = "strapi_jwt";
const USER_KEY = "strapi_user";
const LOGIN_AT_KEY = "strapi_login_at";

export type StrapiRole = {
    id?: number;
    name?: string;
    description?: string;
    type?: string;
};

export type StrapiUser = {
    id: number;
    username: string;
    email: string;
    first_name?: string;
    last_name?: string;
    phone_number?: string;
    confirmed?: boolean;
    blocked?: boolean;
    role?: StrapiRole;
};

type StrapiAuthResponse = {
    jwt: string;
    user: StrapiUser;
};

type StrapiErrorResponse = {
    data: null;
    error?: {
        status?: number;
        name?: string;
        message?: string;
        details?: unknown;
    };
};

function normalizeRole(roleValue: unknown): StrapiRole | undefined {
    if (!roleValue || typeof roleValue !== "object") {
        return undefined;
    }

    let candidate: any = roleValue;

    if (candidate.data && typeof candidate.data === "object") {
        candidate = candidate.data;
    }

    if (candidate.attributes && typeof candidate.attributes === "object") {
        candidate = {
            id: candidate.id ?? candidate.attributes.id,
            ...candidate.attributes,
        };
    }

    const id = typeof candidate.id === "number" ? candidate.id : undefined;
    const name = typeof candidate.name === "string" ? candidate.name : undefined;
    const description =
        typeof candidate.description === "string" ? candidate.description : undefined;
    const type = typeof candidate.type === "string" ? candidate.type : undefined;

    if (!id && !name && !type) {
        return undefined;
    }

    return {
        id,
        name,
        description,
        type,
    };
}

function normalizeUser(userValue: StrapiUser): StrapiUser {
    const normalizedRole = normalizeRole((userValue as any).role);

    return {
        ...userValue,
        role: normalizedRole,
    };
}

async function parseResponse<T>(response: Response): Promise<T> {
    const data = (await response.json()) as T | StrapiErrorResponse;

    if (!response.ok) {
        const error = data as StrapiErrorResponse;
        throw new Error(error.error?.message || "Request failed");
    }

    return data as T;
}

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken() {
    localStorage.removeItem(TOKEN_KEY);
}

export function getStoredUser() {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as StrapiUser) : null;
}

export function setStoredUser(user: StrapiUser) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function removeStoredUser() {
    localStorage.removeItem(USER_KEY);
}

export function getLoginTimestamp() {
    const raw = localStorage.getItem(LOGIN_AT_KEY);
    if (!raw) return null;

    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
}

export function setLoginTimestamp(timestamp: number) {
    localStorage.setItem(LOGIN_AT_KEY, String(timestamp));
}

export function removeLoginTimestamp() {
    localStorage.removeItem(LOGIN_AT_KEY);
}

export async function loginWithStrapi(identifier: string, password: string) {
    const response = await fetch(`${STRAPI_URL}/api/auth/local`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ identifier, password }),
    });

    return parseResponse<StrapiAuthResponse>(response);
}

export type RegisterData = {
    username: string;
    email: string;
    password: string;
    first_name?: string;
    last_name?: string;
    phone_number?: string;
};

export async function registerWithStrapi(data: RegisterData) {
    const response = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return parseResponse<StrapiAuthResponse>(response);
}

export async function fetchCurrentUser(token: string) {
    try {
        const accountResponse = await fetch(`${STRAPI_URL}/api/account/me`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (accountResponse.ok) {
            const user = await parseResponse<StrapiUser>(accountResponse);
            return normalizeUser(user);
        }
    } catch {
        // Fallback to default users-permissions endpoint when custom endpoint is unavailable.
    }

    const fallbackResponse = await fetch(`${STRAPI_URL}/api/users/me?populate=role`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const fallbackUser = await parseResponse<StrapiUser>(fallbackResponse);
    return normalizeUser(fallbackUser);
}

export async function changePassword(
    currentPassword: string,
    password: string,
    passwordConfirmation: string,
    token: string
) {
    const response = await fetch(`${STRAPI_URL}/api/auth/change-password`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            currentPassword,
            password,
            passwordConfirmation,
        }),
    });

    return parseResponse<StrapiAuthResponse>(response);
}