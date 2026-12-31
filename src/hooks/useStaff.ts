import { useEffect, useState } from "react";
import type { Staff, StaffInput } from "../types/staff";
import type { PaginationResponse } from "../types/pagination";
import { 
    getAllStaff, 
    getStaffById,
    createStaff, 
    editStaffById, 
    deleteStaff,
} from "../services/staff";

export default function useStaff() {
    const [staff, setStaff] = useState<Staff[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] =
        useState<PaginationResponse | null>(null);

    // get all staff record
    const fetchStaff = async (page: number = 1) => {
        try {
            setLoading(true);
            setError(null);

            const pageNumber = Number.isFinite(page) && page > 0
                ? Math.floor(page)
                : 1;

            const result = await getAllStaff(pageNumber, 10);
            setStaff(result.data);
            setPagination(result.pagination);
        } catch (err: any) {
            console.error("staff error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch staff"
            );

        } finally {
            setLoading(false);
        }
    };

    // get staff by id record
    const fetchStaffById = async (staffId: number) => {
        try {
            setLoading(true);
            setError(null);

            const result = await getStaffById(staffId);
            setStaff(result.data);
        } catch (err: any) {
            console.error("staff error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch this staff"
            );

        } finally {
            setLoading(false);
        }
    };

    // add staff record
    const addStaff = async (
        data: StaffInput
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await createStaff(data);

            // refresh staff after successful update
            if (updateResult) {
                await fetchStaff();
            }
            
            return true;
        } catch (err: any) {
            console.error("staff error:", err);

            setError(
                err.response?.data?.detail || "Failed to add staff"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // update staff record
    const updateStaffById = async (
        staffId: number,
        data: StaffInput
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await editStaffById(staffId, data);

            // refresh staff after successful update
            if (updateResult) {
                await fetchStaff();
            }
            
            return true;
        } catch (err: any) {
            console.error("staff error:", err);

            setError(
                err.response?.data?.detail || "Failed to update staff"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // delete staff record
    const deleteStaffById = async (
        staffId: number,
    ) => {
        try {
            setLoading(true);
            setError(null);
            
            await deleteStaff(staffId);

            // refresh staff after successful deletion
            await fetchStaff();
            window.location.href = "/staff";
            return true;
        } catch (err: any) {
            console.error("Staff error:", err);

            setError(
                err.response?.data?.detail || "Failed to delete staff"
            );

            return error;

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    return {
        staff,
        pagination,
        loading,
        error,
        refetch: fetchStaff,
        fetchStaffById,
        addStaff,
        updateStaffById,
        deleteStaffById
    };
}