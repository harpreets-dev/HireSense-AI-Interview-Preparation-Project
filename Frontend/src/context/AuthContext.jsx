import { createContext, useContext, useState } from "react";

import {
    loginUser,
    logoutUser,
    getCurrentUser,
} from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const login = async (formData) => {

        try {

            setLoading(true);

            const { data } = await loginUser(formData);

            setUser(data.user);

            return {
                success: true,
            };

        } catch (error) {

            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    "Login failed",
            };

        } finally {

            setLoading(false);

        }

    };

    const checkAuth = async () => {

        try {

            const { data } = await getCurrentUser();

            setUser(data.user);

        } catch {

            setUser(null);

        }

    };

    const logout = async () => {

        try {

            await logoutUser();

        } finally {

            setUser(null);

        }

    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                checkAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);