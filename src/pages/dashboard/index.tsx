import type { Transaction, TransactionInput } from "../../types/transaction";
import useTransaction from "../../hooks/useTransaction";
import useCrudActions from "../../hooks/useCrudAction";
import TransactionTable from "../../pages/transaction/table";
import Pagination from "../../component/pagination";
import Form from "../../component/forms/transaction";
import TitleSection from "../../component/table/titleSection";

const moduleName = "Transaction";

function Dashboard() {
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

    return (
        <>
            <h1 className="text-lg font-bold font-poppins">
                Dashboard
            </h1>

            <section className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
                <TitleSection module={moduleName} onRetry={refetch} onAdd={openAdd} />
                <TransactionTable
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
    )
}

export default Dashboard;