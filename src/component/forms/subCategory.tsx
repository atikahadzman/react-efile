import { useState, type FormEvent } from "react";
import type { SubCategory, SubCategoryInput } from "../../types/subcategory";
import AlertMessage from "../alert/alertMessage";
import useCategory from "../../hooks/useCategory";

interface FormProps {
    data: SubCategory | null;
    errorMessage: string;
    modalTitle: string;
    onSave: (data: SubCategoryInput) => Promise<void>;
    onClose: () => void;
}

export default function SubCategoryForm({
    data,
    errorMessage,
    onSave,
    onClose,
    modalTitle,
}: FormProps) {
    const [subName, setSubName] = useState(data?.subName ?? "");
    const [categoryId, setCategoryId] = useState(
        data?.categoryId ?? ""
    );
    const [saving, setSaving] = useState(false);
    const { category: categories } = useCategory();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        setSaving(true);

        try {
            const selectedCategory = categories.find(
                (item) => item.categoryId === Number(categoryId)
            );

            await onSave({
                subName,
                categoryId: Number(categoryId),
                categoryName: selectedCategory?.categoryName ?? "",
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
                    Sub Category Name
                    <input
                        required
                        value={subName}
                        onChange={(e) => setSubName(e.target.value)}
                        className="mt-1 w-full rounded-lg border p-2"
                    />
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