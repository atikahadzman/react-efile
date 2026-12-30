import { useEffect, useState } from "react";
import type { Category } from "../types/category";
import type { PaginationResponse } from "../types/pagination";
import { 
    getCategory, 
    getCategoryById,
    editCategoryById, 
    deleteCategory,
    createCategory
} from "../services/category";

export default function useCategory() {
    const [category, setCategory] = useState<Category[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] =
        useState<PaginationResponse | null>(null);
        
    // get all category record
    const fetchCategory = async (page: number = 1) => {
        try {
            setLoading(true);
            setError(null);

            const pageNumber = Number.isFinite(page) && page > 0
                ? Math.floor(page)
                : 1;

            const response = await getCategory(pageNumber, 10);
            setCategory(response.data);
            setPagination(response.pagination);
        } catch (err: any) {
            console.error("Category error:", err);

            const detail = err.response?.data?.detail;
            if (Array.isArray(detail)) {
                setError(
                    detail.map((item: any) => item.msg).join(", ")
                );
            } else if (typeof detail === "string") {
                setError(detail);
            } else {
                setError("Failed to fetch category");
            }
        } finally {
            setLoading(false);
        }
    };

    // get category by id record
    const fetchCategoryById = async (categoryId: number) => {
        try {
            setLoading(true);
            setError(null);

            const response = await getCategoryById(categoryId);
            setCategory(response.data);
        } catch (err: any) {
            console.error("Category error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch this category"
            );

        } finally {
            setLoading(false);
        }
    };

    // add category record
    const addCategory = async (
        data: Partial<Category>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await createCategory(data);

            // refresh category after successful update
            if (updateResult) {
                await fetchCategory();
            }
            
            return true;
        } catch (err: any) {
            console.error("Category error:", err);

            setError(
                err.response?.data?.detail || "Failed to add category"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // update category record
    const updateCategoryById = async (
        categoryId: number,
        data: Partial<Category>
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await editCategoryById(categoryId, data);

            // refresh category after successful update
            if (updateResult) {
                await fetchCategory();
            }
            
            return true;
        } catch (err: any) {
            console.error("Category error:", err);

            setError(
                err.response?.data?.detail || "Failed to update category"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // delete category record
    const deleteCategoryById = async (
        categoryId: number,
    ) => {
        try {
            setLoading(true);
            setError(null);
            
            await deleteCategory(categoryId);

            // refresh category after successful deletion
            await fetchCategory();
            window.location.href = "/category";
            return true;
        } catch (err: any) {
            console.error("Category error:", err);

            setError(
                err.response?.data?.detail || "Failed to delete category"
            );

            return error;

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategory();
    }, []);

    return {
        category,
        pagination,
        loading,
        error,
        refetch: fetchCategory,
        fetchCategoryById,
        addCategory,
        updateCategoryById,
        deleteCategoryById
    };
}