import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import EmptyState from "./EmptyState";
export default function DataTable({
  columns,
  rows,
  sort,
  onSort,
  format = {},
}) {
  if (!rows.length)
    return (
      <EmptyState title="No matching records">
        Try another date or clear your filters.
      </EmptyState>
    );
  return (
    <div
      className="table-scroll"
      tabIndex={0}
      role="region"
      aria-label="Attendance records"
    >
      <table>
        <thead>
          <tr>
            {Object.entries(columns).map(([key, label]) => {
              const active = key === sort.key;
              const Icon = active
                ? sort.asc
                  ? ArrowUp
                  : ArrowDown
                : ArrowUpDown;
              return (
                <th
                  scope="col"
                  key={key}
                  aria-sort={
                    active ? (sort.asc ? "ascending" : "descending") : "none"
                  }
                >
                  <button
                    onClick={() => onSort({ key, asc: !active || !sort.asc })}
                  >
                    {label}
                    <Icon size={14} />
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.roll}>
              {Object.keys(columns).map((key) => (
                <td key={key}>
                  {format[key] ? format[key](row[key]) : row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
