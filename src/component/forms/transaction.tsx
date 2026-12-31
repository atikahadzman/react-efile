
import { useState, useEffect } from "react";
import Select from "react-select";
import type { FormEvent } from "react";
import useStaff from "../../hooks/useStaff";
import useFile from "../../hooks/useFiles";
import ModalHeader from "../modal/modalHeader";
import ModalFooter from "../modal/modalFooter";
import DatePickerInput from "../../component/forms/datePickerInput";
import AlertMessage from "../alert/alertMessage";
import type {
    Transaction,
    TransactionInput
} from "../../types/transaction";

interface FormProps {
    data: Transaction | null;
    errorMessage: string;
    modalTitle: string;
    onSave: (data: TransactionInput) => Promise<void>;
    onClose: () => void;
}

const inputClass =
    "w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function TransactionForm({
    data,
    errorMessage,
    onSave,
    onClose,
    modalTitle,
}: FormProps) {
    const [saving, setSaving] = useState(false);
    const [staffId, setStaffId] = useState(
        data?.staffId?.toString() ?? ""
    );
    const [fileId, setFileId] = useState(
        data?.fileId?.toString() ?? ""
    );
    const [fileDateTaken, setFileDateTaken] = useState(
        data?.fileDateTaken ? new Date(data.fileDateTaken) : null
    );
    const [fileDateReturn, setFileDateReturn] = useState(
        data?.fileDateReturn ? new Date(data.fileDateReturn) : null
    );
    const [fileTransStatus, setFileTransStatus] = useState(
        data?.fileTransStatus ?? ""
    );
    const { staff: staffs } = useStaff();
    const { files: files } = useFile();

    useEffect(() => {
        setStaffId(data?.staffId?.toString() ?? "");
        if (data?.fileId) {
            setFileId(data.fileId.toString());
        }
        setFileDateTaken(
            data?.fileDateTaken
                ? new Date(data.fileDateTaken)
                : null
        );

        setFileDateReturn(
            data?.fileDateReturn
                ? new Date(data.fileDateReturn)
                : null
        );
        setFileTransStatus(data?.fileTransStatus ?? "");
    }, [data]);

    const formatDate = (date: Date | null) => {
        if (!date) return null;

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSaving(true);

        try {
            await onSave({
                staffId: Number(staffId),
                fileId: Number(fileId),
                fileDateTaken: formatDate(fileDateTaken),
                fileDateReturn: formatDate(fileDateReturn),
                fileTransStatus,
            });

        } finally {
            setSaving(false);
        }
    };

    const statuses = [
        "Dipulangkan",
        "Belum Dipulangkan"
    ];

    const fileOptions = files.map((item) => ({
        value: String(item.fileId),
        label: `${item.fileNo} - ${item.fileName}`,
    }));

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-y-auto bg-black/50 p-4"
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
                            <label className="block text-sm font-medium text-gray-700">
                                Staff Name
                                <select
                                    name="staffId"
                                    value={staffId}
                                    onChange={(e) =>
                                        setStaffId(e.target.value)
                                    }
                                    className={`mt-1 ${inputClass}`}
                                    required
                                >
                                    <option value="">Select staff</option>
                                    {staffs.map((item) => (
                                        <option
                                            key={item.staffId}
                                            value={item.staffId}
                                        >
                                            {item.staffName}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                File
                                <Select
                                    options={fileOptions}
                                    value={
                                        fileOptions.find(
                                            (option) => Number(option.value) === Number(fileId)
                                        ) ?? null
                                    }
                                    onChange={(selectedOption) =>
                                        setFileId(selectedOption?.value ?? "")
                                    }
                                    placeholder="Search or select file..."
                                    isClearable
                                    isSearchable
                                    className={`mt-1 ${inputClass}`}
                                    classNamePrefix="file-select"
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minHeight: "42px",
                                            borderColor: "#E5E5E5",
                                            borderRadius: "8px",
                                            fontSize: "14px",
                                        }),
                                    }}
                                />
                            </label>

                            <DatePickerInput
                                label="Date file taken"
                                value={fileDateTaken}
                                onChange={setFileDateTaken}
                            />

                            <DatePickerInput
                                label="Date file return"
                                value={fileDateReturn}
                                onChange={setFileDateReturn}
                            />

                            <label className="block text-sm font-medium text-gray-700">
                                Status
                                <select
                                    name="fileTransStatus"
                                    value={fileTransStatus}
                                    onChange={(e) =>
                                        setFileTransStatus(e.target.value)
                                    }
                                    className={`mt-1 ${inputClass}`}
                                    required
                                >
                                    <option value="">Select status</option>
                                    {statuses.map((status) => (
                                        <option
                                            key={status}
                                            value={status}
                                        >
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <ModalFooter
                                onClose={onClose}
                                saving={saving}
                            />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
