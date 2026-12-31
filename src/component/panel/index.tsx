import { HiX } from "react-icons/hi";

const Panel = ({ data, isOpen, onClose }) => {
    return (
        <div
            onClick={(e) => e.stopPropagation()}
            className={`fixed top-0 right-0 h-full w-full sm:max-w-sm bg-gray-50
            border border-0.5 shadow-xs z-40 p-6 overflow-y-auto
            transform transition-transform duration-300 ease-in-out
            ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
            <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"
                aria-label="Close panel"
            >
                <HiX size={20} />
            </button>

            {data?.length === 0 && (
                <div className="text-center py-24 font-semibold text-gray-900">
                    Ops, it's empty here
                </div>
            )}

            {data && (
                <>
                    <div className="mt-6 mb-2">
                        <div className="flex items-center gap-2">
                            <h5 className="text-[24px] font-semibold tracking-tight text-heading">
                                {data.staffName}
                            </h5>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-[14px] text-gray-900 mt-4">
                        <div className={`inline-block w-fit rounded-md px-2 py-1 text-white font-semibold whitespace-nowrap ${
                            data.fileTransStatus === "Dipulangkan"
                                ? "bg-green-500"
                                : data.fileTransStatus === "Belum Dipulangkan"
                                ? "bg-red-500"
                                : "bg-gray-500"
                            }`}>
                            {data.fileTransStatus || "Unknown"}
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-[14px] text-gray-900 mt-4">
                        <p className="font-bold">
                            Title
                        </p>
                        {data.fileName}
                    </div>

                    <div className="flex items-center gap-2 text-[14px] text-gray-900 mt-4">
                        <p className="font-bold">
                            File number
                        </p>
                        {data.fileNo}
                    </div>

                    <div className="flex items-center gap-2 text-[14px] text-gray-900 mt-4">
                        <p className="font-bold">
                            Date file taken
                        </p>
                        {data.fileDateTaken}
                    </div>

                    <div className="flex items-center gap-2 text-[14px] text-gray-900 mt-2">
                        <p className="font-bold">
                            Date file return
                        </p>
                        <span>{data.fileDateReturn}</span>
                    </div>
                </>
            )}
        </div>
    );
};

export default Panel;