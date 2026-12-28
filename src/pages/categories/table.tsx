import type { Category } from "../../types/category";
import { HiOutlinePencilAlt, HiOutlineTrash } from "react-icons/hi";

interface TableProps {
    moduleName: string;
    data: Category[];
    onEdit: (category: Category) => void;
    onDelete: (categoryId: number) => void;
}

const tableColumn = ["Number", "Code", "Title", "Action"];

function Table({ moduleName, data, onDelete, onEdit }: TableProps) {
    return (
        <div className="overflow-x-auto font-poppins">
            <table className="w-full text-center">
                <thead className="bg-slate-50 uppercase text-slate-700">
                    <tr>
                        {tableColumn.map((column) => (
                            <th key={column} className="px-3 py-3">{column}</th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-200 text-slate-900">
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={tableColumn.length} className="p-6 text-gray-400">
                                No {moduleName.toLowerCase()} found
                            </td>
                        </tr>
                    )}

                    {data.map((category) => (
                        <tr key={category.categoryId} className="hover:bg-gray-50">
                            <td className="px-3 py-2">{category.categoryId}</td>
                            <td className="px-3 py-2">{category.categoryCode}</td>
                            <td className="px-3 py-2">{category.categoryName}</td>
                            <td className="px-3 py-5">
                                <div className="flex justify-center gap-4">
                                    <button
                                        type="button"
                                        aria-label="Edit"
                                        className="text-gray-600 hover:text-blue-600"
                                        onClick={() => onEdit(category)}
                                    >
                                        <HiOutlinePencilAlt size={20} />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Delete"
                                        className="text-gray-600 hover:text-red-500"
                                        onClick={() => onDelete(category.categoryId)}
                                    >
                                        <HiOutlineTrash size={20} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Table;