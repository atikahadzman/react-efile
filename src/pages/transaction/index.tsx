import type { Transaction, TransactionInput } from "../../types/transaction";
import useTransaction from "../../hooks/useTransaction";
import useCrudActions from "../../hooks/useCrudAction";
import Table from "./table";
import AlertMessage from "../../component/alert/alertMessage";
import TitleSection from "../../component/table/titleSection";
import Form from "../../component/forms/transaction";
import Pagination from "../../component/pagination";

const moduleName = "Transaction";

function SubCategories() {
    const { 
        transactions, 
        pagination,
        loading, 
        error, 
        refetch, 
        // fetchTransactionById,
        addTransaction,
        updateTransactionById,
        deleteTransactionById
    } = useTransaction();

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
    } = useCrudActions<Transaction, TransactionInput>({
            moduleName,
            getId: (item) => item.transID,
            add: addTransaction,
            update: updateTransactionById,
            remove: deleteTransactionById,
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
                    data={transactions}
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
                        key={editingItem?.transID ?? "new"}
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

export default SubCategories;