interface TableProps {
    tableColumn: string[];
}

function TableColumn({ tableColumn }: TableProps) {
    return (
        <thead className="bg-slate-50 uppercase text-slate-700">
            <tr>
                {tableColumn.map((column) => (
                    <th key={column} className="px-3 py-3">{column}</th>
                ))}
            </tr>
        </thead>
    );
}

export default TableColumn;