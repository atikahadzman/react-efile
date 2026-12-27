export const isTokenExpired = (): boolean => {
    const token = localStorage.getItem("access_token");
    const expiresAt = localStorage.getItem("expires_in");

    if (!token || !expiresAt) {
        return true;
    }

    return Date.now() >= Number(expiresAt);
};
