import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        if (savedToken) {
            setToken(savedToken);
            fetchMe(savedToken);
        } else {
            setLoading(false);
        }
    }, []);

    const fetchMe = async (jwtToken = token) => {
        if (!jwtToken) return;

        try {
            const res = await fetch(`${API_URL}/api/me`, {
                headers: {
                    Authorization: `Bearer ${jwtToken}`,
                },
            });

            const data = await res.json();

            if (!res.ok || data.status !== "ok") {
                throw new Error(data.error || "Failed to fetch user");
            }

            setUser(data.user);
        } catch (err) {
            console.error("fetchMe error:", err.message);
            localStorage.removeItem("token");
            setToken(null);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        const res = await fetch(`${API_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if(res.status === "blocked")
        {
            throw new Error(data.error);
        }

        if (!res.ok || data.status !== "ok") {
            throw new Error(data.error || "Login failed");
        }

        localStorage.setItem("token", data.token);
        setToken(data.token);
        await fetchMe(data.token);

        return data.token;
    };

    const signup = async (name, email, password) => {
        const res = await fetch(`${API_URL}/api/auth/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();

        if (!res.ok || data.status !== "ok") {
            throw new Error(data.error || "Signup failed");
        }

        return data.data.user;
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };

    const value = {
        token,
        user,
        loading,
        login,
        signup,
        logout,
        API_URL,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}
