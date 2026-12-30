import { useState } from "react";
import type { Category, CategoryInput } from "../../types/category";
import { handleDelete } from "../../utils/handleDelete";
import { handleEdit } from "../../utils/handleEdit";
import useCategory from "../../hooks/useCategory";
import Table from "./table";
import AlertMessage from "../../component/alert/alertMessage";
import TitleSection from "../../component/table/titleSection";
import Form from "../../component/forms/category";

const moduleName = "Category";

function Categories() {
    const [successMessage, setSuccess] = useState("");
    const [errorMessage, setError] = useState("");
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [isAdding, setIsAdding] = useState(false);
    const { 
        category, 
        loading, 
        error, 
        refetch, 
        addCategory, 
        updateCategoryById, 
        deleteCategoryById 
    } = useCategory();

    const openAdd = () => {
        setSuccess("");
        setError("");
        setEditingCategory(null);
        setIsAdding(true);
    };

    const closeForm = () => {
        setIsAdding(false);
        setEditingCategory(null);
        setError("");
    };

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
    
    const onSave = async (data: CategoryInput) => {
        setSuccess("");
        setError("");

        if (editingCategory) {
            await handleEdit({
                id: editingCategory.categoryId,
                data,
                moduleName,
                editFunction: updateCategoryById,
                setSuccess,
                setError,
                refetch,
            });
            setEditingCategory(null);
            return;
        }

        if (!(await addCategory(data))) {
            setError("Failed to add category.");
            return; // keep the form open
        }

        setSuccess("Category successfully added.");
        setIsAdding(false);
        await refetch();
    };

    if (loading) return <div className="p-6">Loading {moduleName.toLowerCase()} list...</div>;
    if (error) return <p>{error}</p>;

    return (
        <>
            <h1 className="text-lg font-bold">
                {moduleName}
            </h1>

            <section className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
                <TitleSection module={moduleName} onRetry={refetch} onAdd={openAdd} />
                <AlertMessage type="success" message={successMessage} />
                <AlertMessage type="error" message={errorMessage} />

                <Table
                    moduleName={moduleName}
                    data={category}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />

                {(isAdding || editingCategory) && (
                    <Form
                        key={editingCategory?.categoryId ?? "new"}
                        category={editingCategory}
                        errorMessage={errorMessage}
                        onSave={onSave}
                        onClose={closeForm}
                        modalTitle={editingCategory ? "Edit Category" : "Add Category"}
                    />
                )}
            </section>
        </>
    );
}

export default Categories;