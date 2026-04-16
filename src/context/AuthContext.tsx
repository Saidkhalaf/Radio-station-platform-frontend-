// src/context/AuthContext.tsx
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import {
    fetchCurrentUser,
    getLoginTimestamp,
    getStoredUser,
    getToken,
    loginWithStrapi,
    removeLoginTimestamp,
    registerWithStrapi,
    removeStoredUser,
    removeToken,
    setLoginTimestamp,
    setStoredUser,
    setToken,
    type RegisterData,
    type StrapiUser,
} from "../lib/strapiAuth";

export type AppRole = "Authenticated" | "Supporter" | "Radiohost";

type AuthContextValue = {
    user: StrapiUser | null;
    token: string | null;
    loginAt: number | null;
    role: AppRole | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    hasSupporterAccess: boolean;
    login: (identifier: string, password: string) => Promise<void>;
    register: (data: RegisterData) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;
    hasRole: (...roles: AppRole[]) => boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const mapRole = (user: StrapiUser | null): AppRole | null => {
    const roleCandidates = [user?.role?.name, user?.role?.type]
        .filter((value): value is string => Boolean(value))
        .map((value) => value.trim().toLowerCase().replace(/[\s_-]+/g, ""));

    if (roleCandidates.some((value) => value.includes("supporter"))) return "Supporter";
    if (roleCandidates.some((value) => value.includes("radiohost"))) return "Radiohost";

    return user ? "Authenticated" : null;
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<StrapiUser | null>(getStoredUser());
    const [token, setTokenState] = useState<string | null>(getToken());
    const [loginAt, setLoginAt] = useState<number | null>(getLoginTimestamp());
    const [isLoading, setIsLoading] = useState(true);

    const clearAuth = useCallback(() => {
        setUser(null);
        setTokenState(null);
        setLoginAt(null);
        removeToken();
        removeStoredUser();
        removeLoginTimestamp();
    }, []);

    const syncUser = useCallback(async (jwt: string) => {
        const currentUser = await fetchCurrentUser(jwt);
        setUser(currentUser);
        setStoredUser(currentUser);
        setTokenState(jwt);
    }, []);

    const login = useCallback(
        async (identifier: string, password: string) => {
            const { jwt } = await loginWithStrapi(identifier, password);
            const loginTimestamp = Date.now();
            setToken(jwt);
            setLoginTimestamp(loginTimestamp);
            setLoginAt(loginTimestamp);
            try {
                await syncUser(jwt);
            } catch (error) {
                clearAuth();
                throw error;
            }
        },
        [clearAuth, syncUser]
    );

    const register = useCallback(
        async (data: RegisterData) => {
            const { jwt } = await registerWithStrapi(data);
            const loginTimestamp = Date.now();
            setToken(jwt);
            setLoginTimestamp(loginTimestamp);
            setLoginAt(loginTimestamp);
            try {
                await syncUser(jwt);
            } catch (error) {
                clearAuth();
                throw error;
            }
        },
        [clearAuth, syncUser]
    );

    const refreshUser = useCallback(async () => {
        const jwt = getToken();
        if (!jwt) return clearAuth();

        const existingLoginAt = getLoginTimestamp();
        if (!existingLoginAt) {
            const fallbackTimestamp = Date.now();
            setLoginTimestamp(fallbackTimestamp);
            setLoginAt(fallbackTimestamp);
        } else {
            setLoginAt(existingLoginAt);
        }

        try {
            await syncUser(jwt);
        } catch {
            clearAuth();
        }
    }, [clearAuth, syncUser]);

    useEffect(() => {
        const initAuth = async () => {
            try {
                await refreshUser();
            } finally {
                setIsLoading(false);
            }
        };

        void initAuth();
    }, [refreshUser]);

    const role = mapRole(user);
    const hasSupporterAccess = role === "Supporter" || role === "Radiohost";

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            token,
            loginAt,
            role,
            isAuthenticated: Boolean(user && token),
            isLoading,
            hasSupporterAccess,
            login,
            register,
            logout: clearAuth,
            refreshUser,
            hasRole: (...roles) => Boolean(role && roles.includes(role)),
        }),
        [user, token, loginAt, role, isLoading, hasSupporterAccess, login, register, clearAuth, refreshUser]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
