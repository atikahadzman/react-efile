import type { Category } from "../../types/category";
import { HiOutlinePencilAlt, HiOutlineTrash } from "react-icons/hi";
import TableColumn from "../../component/table/TableColumn";

interface TableProps {
    moduleName: string;
    data: Category[];
    startIndex: number;
    onEdit: (category: Category) => void;
    onDelete: (categoryId: number) => void;
}

const tableColumn = ["Number", "Code", "Title", "Action"];

function Table({ moduleName, data, startIndex, onDelete, onEdit }: TableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-center font-poppins">
                <TableColumn tableColumn={tableColumn}/>

                <tbody className="divide-y divide-slate-200 text-slate-900">
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={tableColumn.length} className="p-6 text-gray-400">
                                No {moduleName.toLowerCase()} found
                            </td>
                        </tr>
                    )}

                    {data.map((category, index) => (
                        <tr 
                            key={category.categoryId} 
                            className="border-b hover:bg-gray-50"
                        >
                            <td className="px-3 py-2">{ startIndex + index + 1}</td>
                            <td className="px-3 py-2">{category.categoryCode}</td>
                            <td className="px-3 py-2">{category.categoryName}</td>
                            <td className="px-3 py-5">
                                <div className="flex justify-center gap-4">
                                    <button
                                        type="button"
                                        aria-label="Edit"
                                        className="text-gray-600 hover:text-red-500"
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