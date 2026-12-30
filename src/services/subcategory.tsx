import axios from "axios";
import api, { getToken } from "../api/axios";
import type { SubCategory, SubCategoryResponse } from "../types/subcategory";

const token = getToken();

export const getSubCategory = async (
    page: number, 
    pageSize: number
): Promise<SubCategoryResponse> => {
    const response = await api.get<SubCategoryResponse>(
        import.meta.env.VITE_BASE_URL + "/sub-category",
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

export const getSubCategoryById = async (
    subid: number
): Promise<SubCategoryResponse> => {
    const response = await api.get<SubCategoryResponse>(
        import.meta.env.VITE_BASE_URL + "/sub-category/" + subid,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
    
    return response.data;
};

export const createSubCategory = async (
    data: Partial<SubCategory>
): Promise<SubCategory> => {
    try {
        const response = await api.post<SubCategory>(
            `${import.meta.env.VITE_BASE_URL}/sub-category/`,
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

export const editSubCategoryById = async (
    subid: number,
    data: Partial<SubCategory>
): Promise<SubCategory> => {
    try {
        const response = await api.put<SubCategory>(
            `${import.meta.env.VITE_BASE_URL}/sub-category/${subid}`,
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

export const deleteSubCategory = async (
    subid: number
): Promise<void> => {
    await api.delete(
        `${import.meta.env.VITE_BASE_URL}/sub-category/${subid}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
};

