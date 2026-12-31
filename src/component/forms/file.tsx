import { useState, type FormEvent } from "react";
import type { Files, FileInput } from "../../types/files";
import AlertMessage from "../alert/alertMessage";
import useCategory from "../../hooks/useCategory";
import useSubCategory from "../../hooks/useSubCategory";
import useCabinet from "../../hooks/useCabinet";
import useLevel from "../../hooks/useLevel";
import ModalHeader from "../modal/modalHeader";
import ModalFooter from "../modal/modalFooter";

interface FormProps {
    data: Files | null;
    errorMessage: string;
    modalTitle: string;
    onSave: (data: FileInput) => Promise<void>;
    onClose: () => void;
}

const inputClass =
    "w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function FileForm({
    data,
    errorMessage,
    onSave,
    onClose,
    modalTitle,
}: FormProps) {
    const [saving, setSaving] = useState(false);
    const [fileNo, setFileNo] = useState(data?.fileNo ?? "");
    const [fileName, setFileName] = useState(data?.fileName ?? "");
    const [categoryId, setCategoryId] = useState(
        data?.categoryId ?? ""
    );
    const [cabinetid, setCabinetId] = useState(
        data?.cabinetid ?? ""
    );
    const [levelid, setLevelId] = useState(
        data?.levelid ?? ""
    );
    const [subid, setSubId] = useState(
        data?.subid ?? ""
    );
    const [fileStatus, setFileStatus] = useState(
        data?.fileStatus ?? ""
    );
    const [fileStat, setFileStat] = useState(
        data?.fileStat ?? ""
    );

    const filestatuses = [
        "Aktif",
        "Tidak aktif"
    ];
    
    const availableFileStatuses = [
        "Buka",
        "Tutup"
    ];
    
    const { category: categories } = useCategory();
    const { subCategory: subcategories } = useSubCategory();
    const { cabinet: cabinets } = useCabinet();
    const { level: level } = useLevel();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        setSaving(true);

        try {
            const selectedCategory = categories.find(
                (item) => item.categoryId === Number(categoryId)
            );
            
            const selectedSubCategory = subcategories.find(
                (item: { subid: number; }) => item.subid === Number(subid)
            );
            
            const selectedCabinet = cabinets.find(
                (item: { cabinetid: number; }) => item.cabinetid === Number(cabinetid)
            );
            const selectedLevel = level.find(
                (item: { levelid: number; }) => item.levelid === Number(levelid)
            );

            if (!selectedCategory || !selectedSubCategory ||
                !selectedCabinet || !selectedLevel) {
                throw new Error("Please select all required fields.");
            }

            await onSave({
                fileNo,
                fileName,
                categoryId: selectedCategory.categoryId,
                subid: selectedSubCategory.subid,
                cabinetid: selectedCabinet.cabinetid,
                levelid: selectedLevel.levelid,
                fileStatus,
                fileStat,
            });
        } catch (error) {
            console.error("Save error:", error);
        } finally {
            setSaving(false);
        }
    };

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
                            <label className="block text-sm font-medium text-gray-700">
                                File Number
                                <input
                                    required
                                    value={fileNo}
                                    onChange={(e) => setFileNo(e.target.value)}
                                    className={`mt-1 ${inputClass}`}
                                />
                            </label>
                
                            <label className="block text-sm font-medium text-gray-700">
                                File Name
                                <input
                                    required
                                    value={fileName}
                                    onChange={(e) => setFileName(e.target.value)}
                                    className={`mt-1 ${inputClass}`}
                                />
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                Category
                                <select
                                    required
                                    value={categoryId}
                                    onChange={(e) =>
                                        setCategoryId(Number(e.target.value))
                                    }
                                    className={`mt-1 ${inputClass}`}
                                >
                                    <option value="">Select category</option>
                                    {categories.map((item) => (
                                        <option
                                            key={item.categoryId}
                                            value={item.categoryId}
                                        >
                                            {item.categoryName}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                Sub Category
                                <select
                                    required
                                    value={subid}
                                    onChange={(e) =>
                                        setSubId(Number(e.target.value))
                                    }
                                    className={`mt-1 ${inputClass}`}
                                >
                                    <option value="">Select sub category</option>
                                    {subcategories.map((item) => (
                                        <option
                                            key={item.subid}
                                            value={item.subid}
                                        >
                                            {item.subName}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                Cabinet
                                <select
                                    required
                                    value={cabinetid}
                                    onChange={(e) =>
                                        setCabinetId(Number(e.target.value))
                                    }
                                    className={`mt-1 ${inputClass}`}
                                >
                                    <option value="">Select cabinet</option>
                                    {cabinets.map((item) => (
                                        <option
                                            key={item.cabinetid}
                                            value={item.cabinetid}
                                        >
                                            {item.cabinetNo}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                Level
                                <select
                                    required
                                    value={levelid}
                                    onChange={(e) =>
                                        setLevelId(Number(e.target.value))
                                    }
                                    className={`mt-1 ${inputClass}`}
                                >
                                    <option value="">Select level</option>
                                    {level.map((item) => (
                                        <option
                                            key={item.levelid}
                                            value={item.levelid}
                                        >
                                            {item.levelNo}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                File Status
                                <select
                                    name="fileStatus"
                                    value={fileStatus}
                                    onChange={(e) => setFileStatus(e.target.value)}
                                    className={`mt-1 ${inputClass}`}
                                    required
                                >
                                    <option className="bg-white text-slate-700" value="">Select status</option>
                                    {filestatuses.map((status) => (
                                        <option className="bg-white text-slate-700" key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                File Status Open/Close
                                <select
                                    name="fileStat"
                                    value={fileStat}
                                    onChange={(e) => setFileStat(e.target.value)}
                                    className={`mt-1 ${inputClass}`}
                                    required
                                >
                                    <option className="bg-white text-slate-700" value="">Select status</option>
                                    {availableFileStatuses.map((status) => (
                                        <option className="bg-white text-slate-700" key={status} value={status}>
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