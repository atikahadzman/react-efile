import { useState } from "react";
import { HiOutlinePencilAlt, HiOutlineTrash } from "react-icons/hi";
import type { Transaction } from "../../types/transaction";
import TableColumn from "../../component/table/TableColumn";
import Panel from "../../component/panel";

interface TableProps {
    moduleName: string;
    data: Transaction[];
    startIndex: number;
    onDelete: (fileId: number) => void;
    onEdit: (Transaction: Transaction) => void;
}

const tableColumn = ["Number", "File title/Number", "Staff Name", "Date Taken", "Date Return", "Status", "Action"];

function Table({ moduleName, data, startIndex, onDelete, onEdit }: TableProps) {
    // panel section
    const [selectedRow, setSelectedRow] = useState(null);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const openPanel = (row: any) => {
        console.log("Selected row:", row);
        setSelectedRow(row);
        setIsPanelOpen(true);
    };
    const closePanel = () => {
        setIsPanelOpen(false);
    };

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
                            key={item.transID} 
                            className="border-b hover:bg-gray-50"
                            onClick={() => openPanel(item)}
                        >
                            <td className="px-3 py-2">{ startIndex + index + 1}</td>
                            <td className="p-3">{item.fileName} ({item.fileNo})</td>
                            <td className="p-3">{item.staffName}</td>
                            <td className="p-3">{item.fileDateTaken}</td>
                            <td className="p-3">{item.fileDateReturn}</td>
                            <td className="p-3">
                                <div className={`inline-block w-fit rounded-md px-2 py-1 text-white font-semibold whitespace-nowrap ${
                                    item.fileTransStatus === "Dipulangkan"
                                        ? "bg-green-500"
                                        : item.fileTransStatus === "Belum Dipulangkan"
                                        ? "bg-red-500"
                                        : "bg-gray-500"
                                    }`}>
                                    {item.fileTransStatus || "Unknown"}
                                </div>
                            </td>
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
                                        onClick={() => onDelete(item.transID)}
                                    >
                                        <HiOutlineTrash size={20} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Panel
                data={selectedRow}
                isOpen={isPanelOpen}
                onClose={closePanel}
            />
        </div>
    );
};

export default Table;