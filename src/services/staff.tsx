import axios from "axios";
import api, { getToken } from "../api/axios";
import type { StaffResponse, StaffInput, Staff } from "../types/staff";

export const getAllStaff = async (
    page: number, 
    pageSize: number
): Promise<StaffResponse> => {
    const token = getToken();

    const response = await axios.get<StaffResponse>(
        import.meta.env.VITE_BASE_URL + "/staff",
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

export const getStaffById = async (
    staffId: number
): Promise<StaffResponse> => {
    const token = getToken();

    const response = await api.get<StaffResponse>(
        import.meta.env.VITE_BASE_URL + "/staff/" + staffId,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
    
    return response.data;
};

export const createStaff = async (
    data: StaffInput
): Promise<Staff> => {
    try {
        const token = getToken();

        const response = await api.post<Staff>(
            `${import.meta.env.VITE_BASE_URL}/staff/`,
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

export const editStaffById = async (
    staffId: number,
    data: StaffInput
): Promise<Staff> => {
    try {
        const token = getToken();

        const response = await api.put<Staff>(
            `${import.meta.env.VITE_BASE_URL}/staff/${staffId}`,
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

export const deleteStaff = async (
    staffId: number
): Promise<void> => {
    const token = getToken();
    
    await api.delete(
        `${import.meta.env.VITE_BASE_URL}/staff/${staffId}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
};
