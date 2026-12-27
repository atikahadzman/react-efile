import { useState } from "react";

import type { Category as CategoryType } from "../../types/category";

import {
    HiOutlineTrash,
    HiOutlinePencilAlt
} from "react-icons/hi";

import useCategory from "../../hooks/useCategory";
import { handleDelete } from "../../utils/handleDelete";

interface TableProps {
    data: CategoryType[];
}

const Table = ({ data }: TableProps) => {
    const [selectedcategoryId, setSelectedcategoryId] = useState(0);
    const [selectedCategoryRecord, setSelectedCategoryRecord] =
        useState<CategoryType | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [successMessage, setSuccess] = useState("");
    const [errorMessage, setError] = useState("");

    const {
        refetch,
        deleteCategoryById,
    } = useCategory();

    const onDeleteCategory = async (categoryId: number) => {
        setSuccess("");
        setError("");

        await handleDelete({
            id: categoryId,
            moduleName: "category",

            deleteFunction: deleteCategoryById,

            setSuccess,
            setError,

            refetch,

            setSelectedId: setSelectedcategoryId,
            resetId: 0,
        });
    };


    return (
        <div className="overflow-x-auto font-poppins">
            {successMessage && (
                <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
                    {successMessage}
                </div>
            )}

            {errorMessage && (
                <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
                    {errorMessage}
                </div>
            )}

            <table className="w-full text-center text-md font-poppins">
                <thead className="bg-slate-50 uppercase text-slate-700">
                    <tr>
                        <th className="px-3 py-2">Number</th>
                        <th className="px-3 py-2">Code</th>
                        <th className="px-3 py-2">Title</th>
                        <th className="px-6 py-5 text-left">Action</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-200 text-slate-900">
                    {data.length > 0 ? (
                        data.map((item) => (
                            <tr
                                key={item.categoryId}
                                className="border-b hover:bg-gray-50"
                            >
                                <td className="px-3 py-2">
                                    {item.categoryId}
                                </td>
                                <td className="px-3 py-2">
                                    {item.categoryCode}
                                </td>
                                <td className="px-3 py-2">
                                    {item.categoryName}
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-4">
                                        <button
                                            type="button"
                                            className="text-gray-600 transition-colors hover:text-gray-300"
                                            aria-label="Edit"
                                            onClick={() => {
                                                setSelectedcategoryId(item.categoryId);
                                                setSelectedCategoryRecord(item);
                                                setShowModal(true);
                                            }}
                                        >
                                            <HiOutlinePencilAlt size={20} />
                                        </button>
                                        <button
                                            type="button"
                                            className="text-gray-600 transition-colors hover:text-red-500"
                                            aria-label="Delete"
                                            onClick={() => onDeleteCategory(item.categoryId)}
                                        >
                                            <HiOutlineTrash size={20} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={4}
                                className="p-6 text-center text-gray-400"
                            >
                                No category found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table;