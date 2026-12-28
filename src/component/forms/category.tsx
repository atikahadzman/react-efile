
import { useState, useEffect } from "react";
import type { Category } from "../../types/category";
import AlertMessage from "../../component/alert/alertMessage";

interface FormProps {
    category: Category;
    onSave: (
        categoryId: number,
        data: Partial<Category>
    ) => Promise<void>;
    onClose: () => void;
    modalTitle?: string;
}

export default function CategoryForm({
    category,
    onSave,
    onClose,
    modalTitle,
}: FormProps) {
    const [successMessage, setSuccess] = useState("");
    const [errorMessage, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [categoryCode, setCategoryCode] = useState("");
    const [categoryName, setCategoryName] = useState("");

    useEffect(() => {
        if (category) {
            setCategoryCode(category.categoryCode || "");
            setCategoryName(category.categoryName || "");
        }
    }, [category]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSuccess("");
        setError("");
        setSaving(true);

        try {
            await onSave(category.categoryId, {
                categoryCode,
                categoryName,
            });
        } catch (err) {
            setError("Failed to update category.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            onClick={(e) =>
                e.target === e.currentTarget && onClose()
            }
        >
            <div className="bg-white rounded-2xl w-full max-w-md p-6 max-h-screen overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {modalTitle}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-xl leading-none"
                    >
                        &times;
                    </button>
                </div>

                <AlertMessage
                    type="success"
                    message={successMessage}
                />
                <AlertMessage
                    type="error"
                    message={errorMessage}
                />

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Category Code
                        </label>
                        <input
                            type="text"
                            name="categoryCode"
                            value={categoryCode}
                            onChange={(e) =>
                                setCategoryCode(e.target.value)
                            }
                            required
                            className="w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Category Name
                        </label>
                        <input
                            type="text"
                            name="categoryName"
                            value={categoryName}
                            onChange={(e) =>
                                setCategoryName(e.target.value)
                            }
                            required
                            className="w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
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
