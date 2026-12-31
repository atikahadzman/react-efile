import { useState, type FormEvent } from "react";
import type { Level, LevelInput } from "../../types/level";
import AlertMessage from "../alert/alertMessage";
import useCategory from "../../hooks/useCategory";
import useSubCategory from "../../hooks/useSubCategory";
import useCabinet from "../../hooks/useCabinet";
import ModalHeader from "../modal/modalHeader";
import ModalFooter from "../modal/modalFooter";

interface FormProps {
    data: Level | null;
    errorMessage: string;
    modalTitle: string;
    onSave: (data: LevelInput) => Promise<void>;
    onClose: () => void;
}

const inputClass =
    "w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function LevelForm({
    data,
    errorMessage,
    onSave,
    onClose,
    modalTitle,
}: FormProps) {
    const [levelNo, setLevelNo] = useState(data?.levelNo ?? "");
    const [levelDesc, setLevelDesc] = useState(data?.levelDesc ?? "");
    const [categoryId, setCategoryId] = useState(
        data?.categoryId ?? ""
    );
    const [subid, setSubId] = useState(
        data?.subid ?? ""
    );
    const [cabinetid, setCabinetId] = useState(
        data?.cabinetid ?? ""
    );
    const [saving, setSaving] = useState(false);
    const { category: categories } = useCategory();
    const { subCategory: subcategories } = useSubCategory();
    const { cabinet: cabinets } = useCabinet();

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

            if (!selectedCategory || !selectedSubCategory || !selectedCabinet) {
                return;
            }

            await onSave({
                levelNo,
                levelDesc,
                categoryId: selectedCategory.categoryId,
                subid: selectedSubCategory.subid,
                cabinetid: selectedCabinet.cabinetid,
            });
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
                                Number
                                <input
                                    required
                                    value={levelNo}
                                    onChange={(e) => setLevelNo(e.target.value)}
                                    className={`mt-1 ${inputClass}`}
                                />
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                Description
                                <input
                                    required
                                    value={levelDesc}
                                    onChange={(e) => setLevelDesc(e.target.value)}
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