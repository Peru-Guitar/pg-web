interface DataTableProps {
  columns: string[];
  rows: string[][];
  /** Accessible name of the table, read by screen readers. */
  caption: string;
}

export const DataTable = ({ columns, rows, caption }: DataTableProps) => (
  <div className="not-prose my-8 overflow-x-auto rounded-card border border-line bg-surface">
    <table className="w-full border-collapse text-left text-sm text-ink sm:text-base">
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-night text-on-night">
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col" className="px-4 py-3 font-semibold">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join("|")} className="border-t border-line even:bg-bg">
            {row.map((cell, index) => (
              <td key={columns[index]} className="px-4 py-3">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
