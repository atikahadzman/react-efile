import axios from "axios";
import api, { getToken } from "../api/axios";
import type { Cabinet, CabinetResponse } from "../types/cabinet";

const token = getToken();

export const getCabinet = async (
    page: number, 
    pageSize: number
): Promise<CabinetResponse> => {
    const response = await api.get<CabinetResponse>(
        import.meta.env.VITE_BASE_URL + "/cabinet",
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

export const getCabinetById = async (
    cabinetid: number
): Promise<CabinetResponse> => {
    const response = await api.get<CabinetResponse>(
        import.meta.env.VITE_BASE_URL + "/cabinet/" + cabinetid,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
    
    return response.data;
};

export const createCabinet = async (
    data: Partial<Cabinet>
): Promise<Cabinet> => {
    try {
        const response = await api.post<Cabinet>(
            `${import.meta.env.VITE_BASE_URL}/cabinet/`,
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

export const editCabinetById = async (
    cabinetid: number,
    data: Partial<Cabinet>
): Promise<Cabinet> => {
    try {
        const response = await api.put<Cabinet>(
            `${import.meta.env.VITE_BASE_URL}/cabinet/${cabinetid}`,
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

export const deleteCabinet = async (
    cabinetid: number
): Promise<void> => {
    await api.delete(
        `${import.meta.env.VITE_BASE_URL}/cabinet/${cabinetid}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
};

