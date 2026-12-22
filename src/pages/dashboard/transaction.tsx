import { useState } from "react";
import type { Transaction as TransactionType } from "../../types/transaction";
import useTransactions from "../../hooks/useTransaction";
import SuccessAlert from "../../component/alert/success";
import ErrorAlert from "../../component/alert/error";
import TransactionForm from "../../component/forms/transaction";
import {
    SquarePen,
    Trash
} from "lucide-react";

const Transaction = () => {
    const [selectedTransactionId, setSelectedTransactionId] = useState(0);
    const [selectedTransactionRecord, setSelectedTransactionRecord] =
        useState<TransactionType | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [successMessage, setSuccess] = useState("");
    const [errorMessage, setError] = useState("");

    const {
        transactions,
        loading,
        error,
        refetch,
        deleteTransactionById,
    } = useTransactions();

    const handleDelete = async (transID: number) => {
        const confirmed = window.confirm("Are you sure you want to delete this transaction?");
        if (!confirmed) return;

        try {
            const deleteTransaction = await deleteTransactionById(transID);

            if (deleteTransaction) {
                setSuccess("Transaction successfully remove.");
                setSelectedTransactionId(0);
            }
        } catch {
            console.error("Failed to remove:", error);
            setError("Remove transaction record failed");
        };

        // reset to 0
        setSelectedTransactionId(0);
    };

    if (loading) {
        return <div className="p-6">Loading transactions...</div>;
    }

    return (
        <section className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">

            {errorMessage && (
                <ErrorAlert message={errorMessage}/>
            )}
            
            {successMessage && (
                <SuccessAlert message={successMessage}/>
            )}

            <div className="flex items-center justify-between p-6">
                <div>
                    <h3 className="text-lg text-slate-700 font-bold">
                        Recent Transactions
                    </h3>
                </div>
                <button
                    onClick={refetch}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800"
                >
                    Retry
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 uppercase text-slate-700">
                    <tr>
                        <th className="px-6 py-4">File Title/Number</th>
                        <th className="px-6 py-4">Date Taken</th>
                        <th className="px-6 py-4">Date Return</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Action</th>
                    </tr>
                    </thead>
                    <tbody className="items-center justify-between divide-y divide-slate-200 text-slate-900 hover:text-slate-700">
                        {transactions.length > 0 ? (
                            transactions.map((item) => (
                                <tr
                                    key={item.transID}
                                    className="border-b hover:bg-gray-50"
                                >
                                    <td className="p-3">
                                        {item.fileName} 
                                        <p>
                                            <span className="text-sm text-slate-700"> 
                                                ({item.fileNo}) 
                                            </span>
                                        </p>
                                    </td>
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
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <button
                                                type="button" 
                                                className="text-gray-600 transition-colors hover:text-gray-300"
                                                aria-label="Edit"
                                                onClick={() => {
                                                    setSelectedTransactionId(item.transID);
                                                    setSelectedTransactionRecord(item);
                                                    setShowModal(true);
                                                }}
                                            >
                                                <SquarePen size={20}/>
                                            </button>
                                            <button 
                                                type="button" 
                                                className="text-gray-600 transition-colors hover:text-red-500"
                                                aria-label="Delete"
                                                onClick={() => handleDelete(item.transID)}
                                            >
                                                <Trash size={20} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="p-6 text-center text-slate-700"
                                >
                                    No transactions found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {showModal && selectedTransactionRecord && (
                    <TransactionForm
                        modalTitle="Update transaction details"
                        id={selectedTransactionId}
                        transaction={selectedTransactionRecord}
                        onClose={() => {
                            setShowModal(false);
                            setSelectedTransactionRecord(null);
                            } 
                        } 
                    />
                )}
            </div>
        </section>
    );
}

export default Transaction;