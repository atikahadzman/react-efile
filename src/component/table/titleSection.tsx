interface TitleSectionProps {
    module: string;
    onRetry: () => void;
    onAdd: () => void;
}

function TitleSection({ module, onRetry, onAdd }: TitleSectionProps) {
    return (
        <>
        <div className="flex items-center justify-between p-6">
            <h3 className="text-lg text-slate-700 font-bold">
                List of {module}
            </h3>

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onRetry}
                    className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition"
                >
                    Refresh
                </button>

                <button
                    type="button"
                    onClick={onAdd}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
                >
                    + Add new {module.toLowerCase()}
                </button>
            </div>
        </div>
        </>
    );
}

export default TitleSection;