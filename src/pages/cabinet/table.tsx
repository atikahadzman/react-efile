import type { Cabinet } from "../../types/cabinet";
import TableColumn from "../../component/table/TableColumn";
import { HiOutlinePencilAlt, HiOutlineTrash } from "react-icons/hi";

interface TableProps {
    moduleName: string;
    data: Cabinet[];
    startIndex: number;
    onEdit: (cabinet: Cabinet) => void;
    onDelete: (cabinetid: number) => void;
}

const tableColumn = ["Number", "Cabinet Number", "Description", "Location", "Action"];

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
                
                    {data.map((item, index) => (
                        <tr 
                            key={item.cabinetid} 
                            className="border-b hover:bg-gray-50"
                        >
                            <td className="px-3 py-2">{ startIndex + index + 1}</td>
                            <td className="px-3 py-2">{item.cabinetNo}</td>
                            <td className="px-3 py-2">{item.cabinetDesc}</td>
                            <td className="px-3 py-2">{item.categoryName} / {item.subName}</td>
                            <td className="px-3 py-5">
                                <div className="flex justify-center gap-4">
                                    <button
                                        type="button"
                                        aria-label="Edit"
                                        className="text-gray-600 hover:text-blue-600"
                                        onClick={() => onEdit(item)}
                                    >
                                        <HiOutlinePencilAlt size={20} />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Delete"
                                        className="text-gray-600 hover:text-red-500"
                                        onClick={() => onDelete(item.cabinetid)}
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