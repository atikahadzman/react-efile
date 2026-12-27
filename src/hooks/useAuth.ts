import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { loginUser } from "../services/auth";

export function useAuth() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (
        username: string,
        password: string
    ) => {
        setLoading(true);
        setError("");

        try {
            const data = await loginUser({
                username,
                password,
            });

            localStorage.setItem(
                "access_token",
                data.access_token
            );

            const expires_in = Date.now() + data.expires_in * 1000;
            localStorage.setItem(
                "expires_in", 
                String(expires_in)
            );

            localStorage.setItem(
                "user",
                JSON.stringify({
                    id: data.id,
                    name: data.name,
                    username: data.username,
                    unit: data.unit,
                    role: data.role,
                })
            );

            const token = localStorage.getItem('access_token');
            console.log('token: ' + token);
            console.log('expires_in: ' + expires_in);

            navigate("/dashboard");
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.detail ||
                    "Invalid username or password"
                );
            } else {
                setError("Something went wrong");
            }

        } finally {
            setLoading(false);
        }
    };

    return {
        handleLogin,
        loading,
        error,
    };
}