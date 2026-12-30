import { useState } from "react";
import { handleDelete } from "../utils/handleDelete";

type ActionResult = string | boolean | null;

interface CrudOptions<T, D> {
    moduleName: string;
    getId: (item: T) => number;
    add: (data: D) => Promise<ActionResult>;
    update: (id: number, data: D) => Promise<ActionResult>;
    remove: (id: number) => Promise<ActionResult>;
    reload: () => Promise<unknown>;
}

export default function useCrudActions<T, D>({
    moduleName, getId, add, update, remove, reload,
}: CrudOptions<T, D>) {
    const [successMessage, setSuccess] = useState("");
    const [errorMessage, setError] = useState("");
    const [editingItem, setEditingItem] = useState<T | null>(null);
    const [isAdding, setIsAdding] = useState(false);

    const clearMessages = () => {
        setSuccess("");
        setError("");
    };

    const openAdd = () => {
        clearMessages();
        setEditingItem(null);
        setIsAdding(true);
    };

    const onEdit = (item: T) => {
        clearMessages();
        setIsAdding(false);
        setEditingItem(item);
    };

    const closeForm = () => {
        setIsAdding(false);
        setEditingItem(null);
        setError("");
    };

    const onDelete = async (id: number) => {
        clearMessages();

        await handleDelete({
            id,
            moduleName,
            deleteFunction: remove,
            setSuccess,
            setError,
            refetch: reload,
            setSelectedId: () => {},
            resetId: 0,
        });
    };

    const onSave = async (data: D) => {
        clearMessages();
        const action = editingItem ? "updated" : "added";

        const ok = editingItem
            ? await update(getId(editingItem), data)
            : await add(data);

        if (ok !== true) {
            setError(
                typeof ok === "string"
                    ? ok
                    : `${moduleName} could not be ${action}.`
            );
            return; // keep the form open
        }

        closeForm();
        setSuccess(`${moduleName} successfully ${action}.`);
        await reload();
    };

    return {
        successMessage, errorMessage, editingItem,
        isFormOpen: isAdding || editingItem !== null,
        openAdd, closeForm, onEdit, onDelete, onSave,
    };
}