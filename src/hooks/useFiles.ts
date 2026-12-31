
import { useEffect, useState } from "react";
import type { Files, FileInput } from "../types/files";
import type { PaginationResponse } from "../types/pagination";
import { 
    getAllFiles, 
    getFileById,
    createFile,
    editFileById, 
    deleteFile,
} from "../services/files";

export default function useFiles () {
    const [files, setFiles] = useState<Files[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] =
        useState<PaginationResponse | null>(null);

    // get all files record
    const fetchFiles = async (page: number = 1) => {
        try {
            setLoading(true);
            setError(null);

            const pageNumber = Number.isFinite(page) && page > 0
                ? Math.floor(page)
                : 1;

            const response = await getAllFiles(pageNumber, 10);
            setFiles(response.data);
            setPagination(response.pagination);
        } catch (err: any) {
            console.error("Files error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch Files"
            );

        } finally {
            setLoading(false);
        }
    };

     // get file by id record
    const fetchFileById = async (fileId: number) => {
        try {
            setLoading(true);
            setError(null);

            const result = await getFileById(fileId);
            setFiles(result.data);
        } catch (err: any) {
            console.error("File error:", err);

            setError(
                err.response?.data?.detail || "Failed to fetch this file"
            );

        } finally {
            setLoading(false);
        }
    };

     // add file record
    const addFile = async (
        data: FileInput
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await createFile(data);

            // refresh file after successful update
            if (updateResult) {
                await fetchFiles();
            }
            
            return true;
        } catch (err: any) {
            console.error("File error:", err);

            setError(
                err.response?.data?.detail || "Failed to add file"
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    // update file record
    const updateFileById = async (
        fileId: number,
        data: FileInput
    ): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);
            
            const updateResult = await editFileById(fileId, data);

            // refresh file after successful update
            if (updateResult) {
                await fetchFiles();
            }
            
            return true;
        } catch (err: any) {
            console.error("File error:", err);

            setError(
                err.response?.data?.detail || "Failed to update file"
            );

            return false;
        } finally {
            setLoading(false);
        }
    };

    // delete file record
    const deleteFileById = async (
        fileId: number,
    ) => {
        try {
            setLoading(true);
            setError(null);
            
            await deleteFile(fileId);

            // refresh file after successful deletion
            await fetchFiles();
            window.location.href = "/files";
            return true;
        } catch (err: any) {
            console.error("File error:", err);

            setError(
                err.response?.data?.detail || "Failed to delete file"
            );

            return error;

        } finally {
            setLoading(false);
        }
    };
    

    useEffect(() => {
        fetchFiles(1);
    }, []);

    return {
        files,
        pagination,
        loading,
        error,
        refetch: fetchFiles,
        fetchFileById,
        addFile,
        updateFileById,
        deleteFileById
    };
};
