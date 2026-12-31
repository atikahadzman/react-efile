import { useState, type FormEvent } from "react";
import type { Level, LevelInput } from "../../types/level";
import AlertMessage from "../alert/alertMessage";
import useCategory from "../../hooks/useCategory";
import useSubCategory from "../../hooks/useSubCategory";
import useCabinet from "../../hooks/useCabinet";

interface FormProps {
    data: Level | null;
    errorMessage: string;
    modalTitle: string;
    onSave: (data: LevelInput) => Promise<void>;
    onClose: () => void;
}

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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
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
                    Number
                    <input
                        required
                        value={levelNo}
                        onChange={(e) => setLevelNo(e.target.value)}
                        className="mt-1 w-full rounded-lg border p-2"
                    />
                </label>

                <label className="block text-sm">
                    Description
                    <input
                        required
                        value={levelDesc}
                        onChange={(e) => setLevelDesc(e.target.value)}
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