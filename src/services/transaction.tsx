import axios from "axios";
import api, { getToken } from "../api/axios";
import type { Transaction, TransactionResponse } from "../types/transaction";

const token = getToken();

export const getTransactions = async (
    page: number, 
    pageSize: number
): Promise<TransactionResponse> => {
    const response = await api.get<TransactionResponse>(
        import.meta.env.VITE_BASE_URL + "/transaction",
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

export const getTransactionById = async (
    transID: number
): Promise<TransactionResponse> => {
    const response = await api.get<TransactionResponse>(
        import.meta.env.VITE_BASE_URL + "/transaction/" + transID,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
    
    return response.data;
};

export const createTransaction = async (
    data: Partial<Transaction>
): Promise<Transaction> => {
    try {
        const response = await api.post<Transaction>(
            `${import.meta.env.VITE_BASE_URL}/transaction/`,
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

export const updateTransaction = async (
    transID: number,
    data: Partial<Transaction>
): Promise<Transaction> => {
    try {
        const response = await api.put<Transaction>(
            `${import.meta.env.VITE_BASE_URL}/transaction/${transID}`,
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

export const deleteTransaction = async (
    transID: number
): Promise<void> => {
    await api.delete(
        `${import.meta.env.VITE_BASE_URL}/transaction/${transID}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        }
    );
};