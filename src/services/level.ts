import axios from "axios";
import api, { getToken } from "../api/axios";
import type { Level, LevelResponse } from "../types/level";

const token = getToken();

export const getLevel = async (
    page: number, 
    pageSize: number
): Promise<LevelResponse> => {
    const response = await api.get<LevelResponse>(
        import.meta.env.VITE_BASE_URL + "/level",
        {
            params: {
                page: page,
                page_size: pageSize
            },
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

export const getLevelById = async (
    levelid: number
): Promise<LevelResponse> => {
    const response = await api.get<LevelResponse>(
        import.meta.env.VITE_BASE_URL + "/level/" + levelid,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
    
    return response.data;
};

export const createLevel = async (
    data: Partial<Level>
): Promise<Level> => {
    try {
        const response = await api.post<Level>(
            `${import.meta.env.VITE_BASE_URL}/level/`,
            data,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch(error) {
        if (axios.isAxiosError(error)) {
            console.error("Status:", error.response?.status);
            console.error("Validation errors:", error.response?.data);
            console.error("Response headers:", error.response?.headers);
        }

        throw error;
    }
};

export const editLevelById = async (
    levelid: number,
    data: Partial<Level>
): Promise<Level> => {
    try {
        const response = await api.put<Level>(
            `${import.meta.env.VITE_BASE_URL}/level/${levelid}`,
            data,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch(error) {
        if (axios.isAxiosError(error)) {
            console.error("Status:", error.response?.status);
            console.error("Validation errors:", error.response?.data);
            console.error("Response headers:", error.response?.headers);
        }

        throw error;
    }
};

export const deleteLevel = async (
    levelid: number
): Promise<void> => {
    await api.delete(
        `${import.meta.env.VITE_BASE_URL}/level/${levelid}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
};

