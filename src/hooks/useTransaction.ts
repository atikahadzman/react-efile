import { useEffect, useState } from "react";
import { 
    getTransactions, 
    updateTransaction, 
    deleteTransaction 
} from "../services/transaction";
import type { Transaction } from "../types/transaction";

export default function useTransactions() {

    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // get all transaction record
    const fetchTransactions = async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await getTransactions();

            setTransactions(data);

        } catch (err: any) {
            console.error("Transaction error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch transactions"
            );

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
        loading,
        error,
        refetch: fetchTransactions,
        updateTransactionById,
        deleteTransactionById
    };
}