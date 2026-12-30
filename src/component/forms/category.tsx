
import { useState, type FormEvent } from "react";
import type { Category, CategoryInput} from "../../types/category";
import AlertMessage from "../../component/alert/alertMessage";

interface FormProps {
    category: Category  | null;
    errorMessage: string;
    modalTitle?: string;
    onSave: (data: CategoryInput) => Promise<void>;
    onClose: () => void;
}

const inputClass =
    "w-full px-3 py-2 border border-[#E5E5E5] text-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";


export default function CategoryForm({
    category,
    onSave,
    onClose,
    modalTitle,
}: FormProps) {
    const [form, setForm] = useState<CategoryInput>({
        categoryCode: category?.categoryCode ?? "",
        categoryName: category?.categoryName ?? "",
    });
    const [saving, setSaving] = useState(false);
    const [successMessage, setSuccess] = useState("");
    const [errorMessage, setError] = useState("");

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
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            onClick={(e) => e.target === e.currentTarget && !saving && onClose()}
        >
            <div className="bg-white rounded-2xl w-full max-w-md p-6 max-h-screen overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-gray-900">{modalTitle}</h2>
                    <button
                        type="button"
                        aria-label="Close"
                        onClick={onClose}
                        disabled={saving}
                        className="text-gray-400 hover:text-gray-600 text-xl leading-none"
                    >
                        &times;
                    </button>
                </div>

                <AlertMessage type="success" message={successMessage} />
                <AlertMessage type="error" message={errorMessage} />

                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">
                        Category Code
                        <input
                            type="text"
                            required
                            value={form.categoryCode}
                            onChange={(e) => setForm({ ...form, categoryCode: e.target.value })}
                            className={`mt-1 ${inputClass}`}
                        />
                    </label>

                    <label className="block text-sm font-medium text-gray-700">
                        Category Name
                        <input
                            type="text"
                            required
                            value={form.categoryName}
                            onChange={(e) => setForm({ ...form, categoryName: e.target.value })}
                            className={`mt-1 ${inputClass}`}
                        />
                    </label>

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
