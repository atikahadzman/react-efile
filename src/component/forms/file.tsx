import { useState, type FormEvent } from "react";
import type { Files, FileInput } from "../../types/files";
import AlertMessage from "../alert/alertMessage";
import useCategory from "../../hooks/useCategory";
import useSubCategory from "../../hooks/useSubCategory";
import useCabinet from "../../hooks/useCabinet";
import useLevel from "../../hooks/useLevel";

interface FormProps {
    data: Files | null;
    errorMessage: string;
    modalTitle: string;
    onSave: (data: FileInput) => Promise<void>;
    onClose: () => void;
}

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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 text-slate-700">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6"
            >
                <h2 className="text-lg font-semibold">
                    {modalTitle}
                </h2>

                <AlertMessage
                    type="error"
                    message={errorMessage}
                />

                <label className="block text-sm">
                    File Number
                    <input
                        required
                        value={fileNo}
                        onChange={(e) => setFileNo(e.target.value)}
                        className="mt-1 w-full rounded-lg border p-2"
                    />
                </label>
                
                <label className="block text-sm">
                    File Name
                    <input
                        required
                        value={fileName}
                        onChange={(e) => setFileName(e.target.value)}
                        className="mt-1 w-full rounded-lg border p-2"
                    />
                </label>

                <label className="block text-sm">
                    Category
                    <select
                        required
                        value={categoryId}
                        onChange={(e) =>
                            setCategoryId(Number(e.target.value))
                        }
                        className="mt-1 w-full rounded-lg border p-2"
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

                <label className="block text-sm">
                    Sub Category
                    <select
                        required
                        value={subid}
                        onChange={(e) =>
                            setSubId(Number(e.target.value))
                        }
                        className="mt-1 w-full rounded-lg border p-2"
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

                <label className="block text-sm">
                    Cabinet
                    <select
                        required
                        value={cabinetid}
                        onChange={(e) =>
                            setCabinetId(Number(e.target.value))
                        }
                        className="mt-1 w-full rounded-lg border p-2"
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

                <label className="block text-sm">
                    Level
                    <select
                        required
                        value={levelid}
                        onChange={(e) =>
                            setLevelId(Number(e.target.value))
                        }
                        className="mt-1 w-full rounded-lg border p-2"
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

                <label className="block text-sm">
                    File Status
                    <select
                        name="fileStatus"
                        value={fileStatus}
                        onChange={(e) => setFileStatus(e.target.value)}
                        className="mt-1 w-full rounded-lg border p-2"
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

                <label className="block text-sm">
                    File Status Open/Close
                    <select
                        name="fileStat"
                        value={fileStat}
                        onChange={(e) => setFileStat(e.target.value)}
                        className="mt-1 w-full rounded-lg border p-2"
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

                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="px-4 py-2 text-sm"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={saving}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white"
                    >
                        {saving ? "Saving..." : "Submit"}
                    </button>
                </div>
            </form>
        </div>
    );
}