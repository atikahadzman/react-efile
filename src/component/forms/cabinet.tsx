import { useState, type FormEvent } from "react";
import type { Cabinet, CabinetInput } from "../../types/cabinet";
import AlertMessage from "../alert/alertMessage";
import useCategory from "../../hooks/useCategory";
import useSubCategory from "../../hooks/useSubCategory";

interface FormProps {
    data: Cabinet | null;
    errorMessage: string;
    modalTitle: string;
    onSave: (data: CabinetInput) => Promise<void>;
    onClose: () => void;
}

export default function CabinetForm({
    data,
    errorMessage,
    onSave,
    onClose,
    modalTitle,
}: FormProps) {
    const [cabinetNo, setCabinetNo] = useState(data?.cabinetNo ?? "");
    const [cabinetDesc, setCabinetDesc] = useState(data?.cabinetDesc ?? "");
    const [categoryId, setCategoryId] = useState(
        data?.categoryId ?? ""
    );
    const [subid, setSubId] = useState(
        data?.subid ?? ""
    );
    const [saving, setSaving] = useState(false);
    const { category: categories } = useCategory();
    const { subCategory: subcategories } = useSubCategory();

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

            if (!selectedCategory || !selectedSubCategory) {
                throw new Error("Please select all required fields.");
            }

            await onSave({
                cabinetNo,
                cabinetDesc,
                categoryId: selectedCategory.categoryId,
                subid: selectedSubCategory.subid,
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
                        value={cabinetNo}
                        onChange={(e) => setCabinetNo(e.target.value)}
                        className="mt-1 w-full rounded-lg border p-2"
                    />
                </label>

                <label className="block text-sm">
                    Description
                    <input
                        required
                        value={cabinetDesc}
                        onChange={(e) => setCabinetDesc(e.target.value)}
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