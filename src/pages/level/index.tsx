import type { Level, LevelInput } from "../../types/level";
import useLevel from "../../hooks/useLevel";
import useCrudActions from "../../hooks/useCrudAction";
import Table from "./table";
import AlertMessage from "../../component/alert/alertMessage";
import TitleSection from "../../component/table/titleSection";
import Form from "../../component/forms/level";
import Pagination from "../../component/pagination";

const moduleName = "Levels";

export default function Level() {
    const { 
        level, 
        pagination,
        loading, 
        error, 
        refetch, 
        addLevel,
        updateLevelById,
        deleteLevelById,
    } = useLevel();

    const {
        successMessage, 
        errorMessage, 
        editingItem, 
        isFormOpen,
        openAdd, 
        closeForm, 
        onEdit, 
        onDelete, 
        onSave,
    } = useCrudActions<Level, LevelInput>({
            moduleName,
            getId: (item) => item.subid,
            add: addLevel,
            update: updateLevelById,
            remove: deleteLevelById,
            reload: () => refetch(pagination?.current_page ?? 1),
    });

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
                    data={level}
                    startIndex={pagination ? (pagination.current_page - 1) * pagination.page_size : 0}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />

                <Pagination
                    pagination={pagination}
                    refetch={refetch}
                />

                {isFormOpen && (
                    <Form
                        key={editingItem?.subid ?? "new"}
                        data={editingItem}
                        errorMessage={errorMessage}
                        modalTitle={editingItem ? `Edit ${moduleName}` : `Add ${moduleName}`}
                        onSave={onSave}
                        onClose={closeForm}
                    />
                )}
            </section>
        </>
    );
}
