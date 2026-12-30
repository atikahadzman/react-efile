import { useEffect, useState } from "react";
import type { Cabinet } from "../types/cabinet";
import type { PaginationResponse } from "../types/pagination";
import { 
    getCabinet, 
    getCabinetById,
    editCabinetById, 
    deleteCabinet,
    createCabinet
} from "../services/cabinet";

export default function useCabinet() {
    const [cabinet, setCabinet] = useState<Cabinet[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] =
        useState<PaginationResponse | null>(null);

    // get all cabinet record
    const fetchCabinet = async (page: number = 1) => {
        try {
            setLoading(true);
            setError(null);

            const pageNumber = Number.isFinite(page) && page > 0
                ? Math.floor(page)
                : 1;

            const result = await getCabinet(pageNumber, 10);
            setCabinet(result.data);
            setPagination(result.pagination);
        } catch (err: any) {
            console.error("Cabinet error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch cabinet"
            );

        } finally {
            setLoading(false);
        }
    };

    // get cabinet by id record
    const fetchCabinetById = async (cabinetid: number) => {
        try {
            setLoading(true);
            setError(null);

            const result = await getCabinetById(cabinetid);
            setCabinet(result.data);
        } catch (err: any) {
            console.error("cabinet error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch this cabinet"
            );

        } finally {
            setLoading(false);
        }
    };

    // add cabinet record
    const addCabinet = async (
        data: Partial<Cabinet>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await createCabinet(data);

            // refresh category after successful update
            if (updateResult) {
                await fetchCabinet();
            }
            
            return true;
        } catch (err: any) {
            console.error("cabinet error:", err);

            setError(
                err.response?.data?.detail || "Failed to add cabinet"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // update cabinet record
    const updateCabinetById = async (
        cabinetid: number,
        data: Partial<Cabinet>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await editCabinetById(cabinetid, data);

            // refresh cabinet after successful update
            if (updateResult) {
                await fetchCabinet();
            }
            
            return true;
        } catch (err: any) {
            console.error("cabinet error:", err);

            setError(
                err.response?.data?.detail || "Failed to update cabinet"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // delete category record
    const deleteCabinetById = async (
        cabinetid: number,
    ) => {
        try {
            setLoading(true);
            setError(null);
            
            await deleteCabinet(cabinetid);

            // refresh category after successful deletion
            await fetchCabinet();
            window.location.href = "/sub-category";
            return true;
        } catch (err: any) {
            console.error("cabinet error:", err);

            setError(
                err.response?.data?.detail || "Failed to delete cabinet"
            );

            return error;

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCabinet();
    }, []);

    return {
        cabinet,
        pagination,
        loading,
        error,
        refetch: fetchCabinet,
        fetchCabinetById,
        addCabinet,
        updateCabinetById,
        deleteCabinetById
    };
}