import axios from "axios";
import api, { getToken } from "../api/axios";
import type { FilesResponse, FileInput } from "../types/files";


export const getAllFiles = async (
    page: number, 
    pageSize: number
): Promise<FilesResponse> => {
    const token = getToken();

    const response = await axios.get<FilesResponse>(
        import.meta.env.VITE_BASE_URL + "/file",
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

export const getFileById = async (
    fileId: number
): Promise<FilesResponse> => {
    const token = getToken();

    const response = await api.get<FilesResponse>(
        import.meta.env.VITE_BASE_URL + "/file/" + fileId,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
    
    return response.data;
};

export const createFile = async (
    data: FileInput
): Promise<File> => {
    try {
        const token = getToken();

        const response = await api.post<File>(
            `${import.meta.env.VITE_BASE_URL}/file/`,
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

export const editFileById = async (
    fileId: number,
    data: FileInput
): Promise<File> => {
    try {
        const token = getToken();

        const response = await api.put<File>(
            `${import.meta.env.VITE_BASE_URL}/file/${fileId}`,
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

export const deleteFile = async (
    fileId: number
): Promise<void> => {
    const token = getToken();
    
    await api.delete(
        `${import.meta.env.VITE_BASE_URL}/file/${fileId}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
};
