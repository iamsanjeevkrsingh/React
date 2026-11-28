const COLUMNS = ["Name", "Price", "Quantity", "Brand", "Category", "Sub Category"];

function TableHeader() {
  return (
    <thead className="bg-slate-50 text-left text-xs tracking-wide text-slate-500 uppercase">
      <tr>
        {COLUMNS.map((column) => (
          <th key={column} className="px-4 py-3 font-medium">
            {column}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export default TableHeader;
