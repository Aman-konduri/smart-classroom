export function csvText(columns, rows) {
  const escapeCell = (value) => {
    const text = String(value);
    const safe = /^[\s]*[=+@-]/.test(text) ? "'" + text : text;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  return [
    Object.values(columns),
    ...rows.map((row) => Object.keys(columns).map((key) => row[key])),
  ]
    .map((line) => line.map(escapeCell).join(","))
    .join("\r\n");
}
export function downloadCSV(name, columns, rows) {
  const url = URL.createObjectURL(
    new Blob(["\ufeff", csvText(columns, rows)], {
      type: "text/csv;charset=utf-8",
    }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = name + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
