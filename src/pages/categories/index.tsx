import useCategory from "../../hooks/useCategory"
import Table from "./table"
// import Pagination from "../../component/pagination";

function Category() {
    const {
            category,
            loading,
            // pagination,
            error,
            refetch
        } = useCategory();
    
        if (loading) {
            return <div className="p-6">Loading category list...</div>;
        }
    
        if (error) {
            return <p>{error}</p>;
        }

    return (
        <>
            <h1 className="text-lg font-bold">
                Category
            </h1>

            <section className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-6">
                    <h3 className="text-lg text-slate-700 font-bold">
                        List of Category
                    </h3>
                    <button
                        onClick={() => refetch()}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800"
                    >
                        Retry
                    </button>
                </div>
                    
                <Table 
                    data={category}
                />
                {/* <Pagination
                    pagination={pagination}
                    refetch={refetch}
                /> */}

            </section>
        </>
    )
}

export default Category;