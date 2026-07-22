import { createContext, useContext, useState } from "react";
import { loginUser } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const login = async (formData) => {

        try {

            setLoading(true);

            const { data } = await loginUser(formData);

            localStorage.setItem("token", data.token);

            setUser(data.user);

            return {
                success: true,
                data,
            };

        } catch (error) {

            return {
                success: false,
                message:
                    error.response?.data?.message || "Login failed",
            };

        } finally {
            setLoading(false);
        }
    };

    const logout = () => {

        localStorage.removeItem("token");

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);