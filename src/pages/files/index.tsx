import useFiles from "../../hooks/useFiles";
import useCrudActions from "../../hooks/useCrudAction";
import AlertMessage from "../../component/alert/alertMessage";
import TitleSection from "../../component/table/titleSection";
import Table from './table'
import Pagination from "../../component/pagination";
import type { Files, FileInput } from "../../types/files";
import Form from "../../component/forms/file";

const moduleName = "Files";

function Files() {
    const {
            files,
            pagination,
            loading,
            error,
            refetch,
            // fetchFileById,
            addFile,
            updateFileById,
            deleteFileById
        } = useFiles();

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
        } = useCrudActions<File, FileInput>({
                moduleName,
                getId: (item: Files) => item.fileId,
                add: addFile,
                update: updateFileById,
                remove: deleteFileById,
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
                    data={files}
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
                        key={editingItem?.fileId ?? "new"}
                        data={editingItem}
                        errorMessage={errorMessage}
                        modalTitle={editingItem ? `Edit ${moduleName}` : `Add ${moduleName}`}
                        onSave={onSave}
                        onClose={closeForm}
                    />
                )}

            </section>
        </>
    )
}

export default Files;