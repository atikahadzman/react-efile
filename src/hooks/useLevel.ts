import { useEffect, useState } from "react";
import type { Level } from "../types/level";
import type { PaginationResponse } from "../types/pagination";
import { 
    getLevel, 
    getLevelById,
    editLevelById, 
    deleteLevel,
    createLevel
} from "../services/level";

export default function useLevel() {
    const [level, setLevel] = useState<Level[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] =
        useState<PaginationResponse | null>(null);

    // get all level record
    const fetchLevel = async (page: number = 1) => {
        try {
            setLoading(true);
            setError(null);

            const pageNumber = Number.isFinite(page) && page > 0
                ? Math.floor(page)
                : 1;

            const result = await getLevel(pageNumber, 10);
            setLevel(result.data);
            setPagination(result.pagination);
        } catch (err: any) {
            console.error("Level error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch level"
            );

        } finally {
            setLoading(false);
        }
    };

    // get level by id record
    const fetchLevelById = async (levelid: number) => {
        try {
            setLoading(true);
            setError(null);

            const result = await getLevelById(levelid);
            setLevel(result.data);
        } catch (err: any) {
            console.error("level error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch this level"
            );

        } finally {
            setLoading(false);
        }
    };

    // add level record
    const addLevel = async (
        data: Partial<Level>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await createLevel(data);

            // refresh level after successful update
            if (updateResult) {
                await fetchLevel();
            }
            
            return true;
        } catch (err: any) {
            console.error("level error:", err);

            setError(
                err.response?.data?.detail || "Failed to add level"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // update level record
    const updateLevelById = async (
        levelid: number,
        data: Partial<Level>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await editLevelById(levelid, data);

            // refresh level after successful update
            if (updateResult) {
                await fetchLevel();
            }
            
            return true;
        } catch (err: any) {
            console.error("level error:", err);

            setError(
                err.response?.data?.detail || "Failed to update level"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // delete level record
    const deleteLevelById = async (
        levelid: number,
    ) => {
        try {
            setLoading(true);
            setError(null);
            
            await deleteLevel(levelid);

            // refresh level after successful deletion
            await fetchLevel();
            window.location.href = "/level";
            return true;
        } catch (err: any) {
            console.error("level error:", err);

            setError(
                err.response?.data?.detail || "Failed to delete level"
            );

            return error;

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLevel();
    }, []);

    return {
        level,
        pagination,
        loading,
        error,
        refetch: fetchLevel,
        fetchLevelById,
        addLevel,
        updateLevelById,
        deleteLevelById
    };
}