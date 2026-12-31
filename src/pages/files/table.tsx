
import { HiOutlinePencilAlt, HiOutlineTrash } from "react-icons/hi";
import type { Files } from "../../types/files";
import TableColumn from "../../component/table/TableColumn";

interface TableProps {
    moduleName: string;
    data: Files[];
    startIndex: number;
    onDelete: (fileId: number) => void;
    onEdit: (files: Files) => void;
}

const tableColumn = ["Number", "File Number", "Title", "Location", "Aktif/Tidak aktif", "Status", "Date Register", "Action"];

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
                
                    {data.length > 0 && (
                        data.map((item, index) => (
                            <tr
                                key={item.fileId}
                                className="border-b hover:bg-gray-50"
                            >
                                <td className="px-3 py-2">{ startIndex + index + 1}</td>
                                <td className="p-3">{item.fileNo}</td>
                                <td className="p-3">{item.fileName}</td>
                                <td className="p-3">
                                    {item?.categoryCode} /
                                    {item?.subName} /
                                    {item?.cabinetNo} /
                                    {item?.levelDesc}
                                </td>
                                <td className="p-3">
                                    <div className={`inline-block w-fit rounded-md px-2 py-1 text-white font-semibold whitespace-nowrap ${
                                        item.fileStatus === "Aktif"
                                            ? "bg-green-500"
                                            : item.fileStatus === "Tidak aktif" || item.fileStatus === "Tidak Aktif"
                                            ? "bg-red-500"
                                            : "bg-gray-500"
                                        }`}>
                                        {item.fileStatus || "Unknown"}
                                    </div>
                                </td>
                                <td className="p-3">
                                    <div className={`inline-block w-fit rounded-md px-2 py-1 text-white font-semibold whitespace-nowrap ${
                                        item.fileStat === "Buka"
                                            ? "bg-green-500"
                                            : item.fileStat === "Tutup"
                                            ? "bg-red-500"
                                            : "bg-gray-500"
                                        }`}>
                                        {item.fileStat || "Unknown"}
                                    </div>
                                </td>
                                <td className="p-3">{item.fileDateIn}</td>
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
                                            onClick={() => onDelete(item.subid)}
                                        >
                                            <HiOutlineTrash size={20} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table;