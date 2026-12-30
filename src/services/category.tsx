import axios from "axios";
import api, { getToken } from "../api/axios";
import type { Category, CategoryResponse } from "../types/category";

const token = getToken();

export const getCategory = async (
        page: number, 
        pageSize: number
): Promise<CategoryResponse> => {
    const response = await api.get<CategoryResponse>(
        import.meta.env.VITE_BASE_URL + "/category",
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

export const getCategoryById = async (
    categoryId: number
): Promise<CategoryResponse> => {
    const response = await api.get<CategoryResponse>(
        import.meta.env.VITE_BASE_URL + "/category/" + categoryId,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
    
    return response.data;
};

export const createCategory = async (
    data: Partial<Category>
): Promise<Category> => {
    try {
        const response = await api.post<Category>(
            `${import.meta.env.VITE_BASE_URL}/category/`,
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

export const editCategoryById = async (
    categoryId: number,
    data: Partial<Category>
): Promise<Category> => {
    try {
        const response = await api.put<Category>(
            `${import.meta.env.VITE_BASE_URL}/category/${categoryId}`,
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

export const deleteCategory = async (
    categoryId: number
): Promise<void> => {
    await api.delete(
        `${import.meta.env.VITE_BASE_URL}/category/${categoryId}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
};