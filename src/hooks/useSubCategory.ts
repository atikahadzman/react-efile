import { useEffect, useState } from "react";
import type { SubCategory } from "../types/subcategory";
import type { PaginationResponse } from "../types/pagination";
import { 
    getSubCategory, 
    getSubCategoryById,
    editSubCategoryById, 
    deleteSubCategory,
    createSubCategory
} from "../services/subcategory";

export default function useSubCategory() {
    const [subCategory, setSubCategory] = useState<SubCategory[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] =
        useState<PaginationResponse | null>(null);

    // get all sub category record
    const fetchSubCategory = async (page: number = 1) => {
        try {
            setLoading(true);
            setError(null);

            const pageNumber = Number.isFinite(page) && page > 0
                ? Math.floor(page)
                : 1;

            const result = await getSubCategory(pageNumber, 10);
            setSubCategory(result.data);
            setPagination(result.pagination);
        } catch (err: any) {
            console.error("Sub category error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch sub category"
            );

        } finally {
            setLoading(false);
        }
    };

    // get sub category by id record
    const fetchSubCategoryById = async (categoryId: number) => {
        try {
            setLoading(true);
            setError(null);

            const result = await getSubCategoryById(categoryId);
            setSubCategory(result.data);
        } catch (err: any) {
            console.error("Sub category error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch this sub category"
            );

        } finally {
            setLoading(false);
        }
    };

    // add sub category record
    const addSubCategory = async (
        data: Partial<SubCategory>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await createSubCategory(data);

            // refresh category after successful update
            if (updateResult) {
                await fetchSubCategory();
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

    // update sub category record
    const updateSubCategoryById = async (
        categoryId: number,
        data: Partial<SubCategory>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await editSubCategoryById(categoryId, data);

            // refresh sub category after successful update
            if (updateResult) {
                await fetchSubCategory();
            }
            
            return true;
        } catch (err: any) {
            console.error("Sub category error:", err);

            setError(
                err.response?.data?.detail || "Failed to update sub category"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // delete category record
    const deleteSubCategoryById = async (
        categoryId: number,
    ) => {
        try {
            setLoading(true);
            setError(null);
            
            await deleteSubCategory(categoryId);

            // refresh category after successful deletion
            await fetchSubCategory();
            window.location.href = "/sub-category";
            return true;
        } catch (err: any) {
            console.error("Sub category error:", err);

            setError(
                err.response?.data?.detail || "Failed to delete sub category"
            );

            return error;

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubCategory();
    }, []);

    return {
        subCategory,
        pagination,
        loading,
        error,
        refetch: fetchSubCategory,
        fetchSubCategoryById,
        addSubCategory,
        updateSubCategoryById,
        deleteSubCategoryById
    };
}