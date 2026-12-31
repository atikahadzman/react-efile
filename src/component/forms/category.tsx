
import { useState, type FormEvent } from "react";
import type { Category, CategoryInput} from "../../types/category";
import ModalHeader from "../modal/modalHeader";
import ModalFooter from "../modal/modalFooter";

interface FormProps {
    data: Category | null;
    errorMessage: string;
    modalTitle?: string;
    onSave: (data: CategoryInput) => Promise<void>;
    onClose: () => void;
}

const inputClass =
    "w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function CategoryForm({
    data,
    onSave,
    onClose,
    modalTitle,
}: FormProps) {
    const [form, setForm] = useState<CategoryInput>({
        categoryCode: data?.categoryCode ?? "",
        categoryName: data?.categoryName ?? "",
    });
    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            await onSave(form);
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
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <label className="block text-sm font-medium text-gray-700">
                                Code
                                <input
                                    type="text"
                                    required
                                    value={form.categoryCode}
                                    onChange={(e) => setForm({ ...form, categoryCode: e.target.value })}
                                    className={`mt-1 ${inputClass}`}
                                />
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                Name
                                <input
                                    type="text"
                                    required
                                    value={form.categoryName}
                                    onChange={(e) => setForm({ ...form, categoryName: e.target.value })}
                                    className={`mt-1 ${inputClass}`}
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
