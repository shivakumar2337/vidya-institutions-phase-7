export interface Column<T> {
  key: keyof T;
  header: string;

  render?: (row: T) => React.ReactNode;
}
interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
}

// Helper function to read nested values
function getValue(obj: any, path: string) {
  return path.split(".").reduce((value, key) => value?.[key], obj);
}

export default function DataTable<T>({
  columns,
  data,
}: DataTableProps<T>) {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={String(column.key)}
              className="border p-3 text-left"
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {columns.map((column) => (
              <td
                key={String(column.key)}
                className="border p-3"
              >
               {column.render
  ? column.render(row)
  : String(row[column.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}