import { useState } from "react";
import type { Category } from "../../types/category";
import { handleDelete } from "../../utils/handleDelete";
import { handleEdit } from "../../utils/handleEdit";
import useCategory from "../../hooks/useCategory";
import Table from "./table";
import AlertMessage from "../../component/alert/alertMessage";
import TitleSection from "../../component/table/titleSection";
import Form from "../../component/forms/category";

const moduleName = "Category";

function Categories() {
    const { category, loading, error, refetch, updateCategoryById, deleteCategoryById } = useCategory();
    const [successMessage, setSuccess] = useState("");
    const [errorMessage, setError] = useState("");
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);

    const onDelete = async (categoryId: number) => {
        setSuccess("");
        setError("");

        await handleDelete({
            id: categoryId,
            moduleName: moduleName,
            deleteFunction: deleteCategoryById,
            setSuccess,
            setError,
            refetch,
            setSelectedId: () => {},
            resetId: 0,
        });
    };

    const onEdit = (category: Category) => {
        setSuccess("");
        setError("");
        setEditingCategory(category);
    };
    
    const onSave = async (categoryId: number, data: Partial<Category>) => {
        setSuccess("");
        setError("");

        await handleEdit({
            id: categoryId,
            data,
            moduleName,
            editFunction: updateCategoryById,
            setSuccess,
            setError,
            refetch,
        });

        setEditingCategory(null);
    };

    if (loading) return <div className="p-6">Loading {moduleName.toLowerCase()} list...</div>;
    if (error) return <p>{error}</p>;

    return (
        <>
            <h1 className="text-lg font-bold">
                {moduleName}
            </h1>

            <section className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
                <TitleSection module={moduleName} onRetry={refetch} />
                <AlertMessage type="success" message={successMessage} />
                <AlertMessage type="error" message={errorMessage} />

                <Table
                    moduleName={moduleName}
                    data={category}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />

                {editingCategory && (
                    <Form
                        key={editingCategory.categoryId}
                        category={editingCategory}
                        onSave={onSave}
                        onClose={() => setEditingCategory(null)}
                        modalTitle="Edit Category"
                    />
                )}
            </section>
        </>
    );
}

export default Categories;