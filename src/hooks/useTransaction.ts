import { useEffect, useState } from "react";
import type { Transaction } from "../types/transaction";
import type { PaginationResponse } from "../types/pagination";
import { 
    getTransactions, 
    getTransactionById,
    createTransaction,
    updateTransaction, 
    deleteTransaction 
} from "../services/transaction";

export default function useTransactions() {

    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] =
        useState<PaginationResponse | null>(null);

    // get all transaction record
    const fetchTransactions = async (page: number = 1) => {
        try {
            setLoading(true);
            setError(null);

            const pageNumber = Number.isFinite(page) && page > 0
                ? Math.floor(page)
                : 1;

            const response = await getTransactions(pageNumber, 10);
            setTransactions(response.data);
            setPagination(response.pagination);
        } catch (err: any) {
            console.error("Transaction error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch transactions"
            );

        } finally {
            setLoading(false);
        }
    };

    const fetchTransactionById = async (subid: number) => {
        try {
            setLoading(true);
            setError(null);

            const result = await getTransactionById(subid);
            setTransactions(result.data);
        } catch (err: any) {
            console.error("Sub category error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch this sub category"
            );

        } finally {
            setLoading(false);
        }
    };

    const addTransaction = async (
            data: Partial<Transaction>
        ): Promise<boolean> => {
            try {
                setLoading(true);
                setError(null);
                
                const updateResult = await createTransaction(data);
    
                // refresh category after successful update
                if (updateResult) {
                    await fetchTransactions();
                }
                
                return true;
            } catch (err: any) {
                console.error("Sub category error:", err);
    
                setError(
                    err.response?.data?.detail || "Failed to add sub category"
                );
    
                return false;
    
            } finally {
                setLoading(false);
            }
        };

    // update transaction record
    const updateTransactionById = async (
        transID: number,
        data: Partial<Transaction>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await updateTransaction(transID, data);

            // refresh transactions after successful update
            if (updateResult) {
                await fetchTransactions();
            }
            
            return true;
        } catch (err: any) {
            console.error("Transaction error:", err);

            setError(
                err.response?.data?.detail || "Failed to update transactions"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // delete transaction record
    const deleteTransactionById = async (
        transID: number,
    ) => {
        try {
            setLoading(true);
            setError(null);
            
            await deleteTransaction(transID);

            // refresh transactions after successful deletion
            await fetchTransactions();
            
            return true;
        } catch (err: any) {
            console.error("Transaction error:", err);

            setError(
                err.response?.data?.detail || "Failed to delete transactions"
            );

            return error;

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    return {
        transactions,
        pagination,
        loading,
        error,
        refetch: fetchTransactions,
        fetchTransactionById,
        addTransaction,
        updateTransactionById,
        deleteTransactionById
    };
}