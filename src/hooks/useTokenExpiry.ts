import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isTokenExpired } from "../utils/auth";

export const useTokenExpiry = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const checkExpiry = () => {
            if (isTokenExpired()) {
                localStorage.removeItem("access_token");
                localStorage.removeItem("expires_in");
                navigate("/login", { replace: true });
            }
        };

        checkExpiry();

        const interval = setInterval(checkExpiry, 1000);

        return () => clearInterval(interval);

    }, [navigate]);
};