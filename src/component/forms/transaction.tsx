import { useState, useEffect } from "react";
import type { Transaction } from "../../types/transaction";
import useTransactions from "../../hooks/useTransaction";
import DatePickerInput from "../../component/forms/datePickerInput";
import SuccessAlert from "../../component/alert/success";
import ErrorAlert from "../../component/alert/error";

interface FormProps {
    id: number;
    modalTitle: string;
    transaction: Transaction;

    onClose: () => void;
}

export default function TransactionForm({
    id,
    modalTitle,
    transaction,
    onClose
}: FormProps) {
    const [successMessage, setSuccess] = useState("");
    const [errorMessage, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [fileDateTaken, setFileDateTaken] = useState<Date | null>(null);
    const [fileDateReturn, setFileDateReturn] = useState<Date | null>(null);
    const [fileTransStatus, setFileTransStatus] = useState(transaction?.fileTransStatus || "");

    useEffect(() => {
        if (transaction?.fileTransStatus) {
            setFileTransStatus(transaction.fileTransStatus);
        }
    }, [transaction]);


    useEffect(() => {
        if (transaction) {
            setFileDateTaken(
                transaction.fileDateTaken
                    ? new Date(transaction.fileDateTaken)
                    : null
            );

            setFileDateReturn(
                transaction.fileDateReturn
                    ? new Date(transaction.fileDateReturn)
                    : null
            );
        }
    }, [transaction]);
    
    const {
        error,
        updateTransactionById,
    } = useTransactions();

    const formatDate = (date: Date | null) => {
    if (!date) return null;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSaving(true);
        try {

            const payload = {
                fileDateReturn: formatDate(fileDateReturn),
                fileDateTaken: formatDate(fileDateTaken),
                fileTransStatus: fileTransStatus,
            };

            const updateTransaction = await updateTransactionById(
                id,
                payload
            );

            if (updateTransaction) {
                setSuccess("Transaction details updated successfully!");

                setTimeout(() => {
                    setSuccess("");
                    onClose();
                }, 10000);
            }
        } catch (err) {
            console.error("Update failed:", err);
            setError("Update transaction record failed");
        } finally {
            setSaving(false);
        }
    };

    const statuses = [
        "Dipulangkan",
        "Belum Dipulangkan"
    ];

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white rounded-2xl w-full max-w-md p-6 max-h-screen overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {modalTitle}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-xl leading-none"
                    >
                        &times;
                    </button>
                </div>

                {errorMessage && (
                    <ErrorAlert message={errorMessage}/>
                )}
                
                {successMessage && (
                    <SuccessAlert message={successMessage}/>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <DatePickerInput
                        label={"Date file taken"}
                        value={fileDateTaken}
                        onChange={setFileDateTaken}
                    />

                    <DatePickerInput
                        label={"Date file return"}
                        value={fileDateReturn}
                        onChange={setFileDateReturn}
                    />

                    <select
                        name="fileTransStatus"
                        value={fileTransStatus}
                        onChange={(e) => setFileTransStatus(e.target.value)}
                        className="w-full px-3 py-2 block mb-2 border border-[#E5E5E5] text-slate-700 text-center rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    >
                        <option className="bg-white text-slate-700" value="">Select status</option>
                        {statuses.map((status) => (
                            <option className="bg-white text-slate-700" key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2.5 border border-[#E5E5E5] text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-medium rounded-lg transition"
                        >
                            {saving ? "Saving..." : "Submit"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}