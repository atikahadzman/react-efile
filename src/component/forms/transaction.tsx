import { useState, useEffect } from "react";
import type { Transaction } from "../../types/transaction";
import useTransactions from "../../hooks/useTransaction";
import DatePickerInput from "../../component/forms/datePickerInput";
import SuccessAlert from "../../component/alert/success";
import ErrorAlert from "../../component/alert/error";
import ModalHeader from "../modal/modalHeader";
import ModalFooter from "../modal/modalFooter";
import AlertMessage from "../alert/alertMessage";

interface FormProps {
    id: number;
    modalTitle: string;
    transaction: Transaction;

    onClose: () => void;
}

const inputClass =
    "w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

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
            className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-y-auto overflow-x-hidden bg-black/50 p-4"
            onClick={(e) =>
                e.target === e.currentTarget && !saving && onClose()
            }
        >
            <div className="relative w-full max-w-2xl max-h-full">
                <div className="relative bg-white border border-gray-200 rounded-xl shadow-lg p-4 md:p-6">
                    <ModalHeader
                        modalTitle={modalTitle}
                        onClose={onClose}
                        saving={saving}
                    />

                    <div className="py-4 md:py-6">
                        <AlertMessage
                            type="error"
                            message={errorMessage}
                        />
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

                            <label className="block text-sm font-medium text-gray-700">
                                Status
                                <select
                                    name="fileTransStatus"
                                    value={fileTransStatus}
                                    onChange={(e) => setFileTransStatus(e.target.value)}
                                    className={`mt-1 ${inputClass}`}
                                    required
                                >
                                    <option className="bg-white text-slate-700" value="">Select status</option>
                                    {statuses.map((status) => (
                                        <option className="bg-white text-slate-700" key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}