import { useState, type FormEvent } from "react";
import type { SubCategory, SubCategoryInput } from "../../types/subcategory";
import AlertMessage from "../alert/alertMessage";
import useCategory from "../../hooks/useCategory";
import ModalHeader from "../modal/modalHeader";
import ModalFooter from "../modal/modalFooter";

interface FormProps {
    data: SubCategory | null;
    errorMessage: string;
    modalTitle: string;
    onSave: (data: SubCategoryInput) => Promise<void>;
    onClose: () => void;
}

const inputClass =
    "w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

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
                                Name
                                <input
                                    type="text"
                                    value={subName}
                                    onChange={(e) => setSubName(e.target.value)}
                                    className={`mt-1 ${inputClass}`}
                                    required
                                />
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