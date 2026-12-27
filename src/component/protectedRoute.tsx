import { Navigate, Outlet } from "react-router-dom";
import { isTokenExpired } from "../utils/auth";

const protectedRoute = () => {

    if (isTokenExpired()) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

export default protectedRoute;