const escapeCsvValue = (value) => {
  if (value === null || value === undefined) {
    return "";
  }

  const stringValue = String(value);

  return `"${stringValue.replace(/"/g, '""')}"`;
};

const convertToCsv = (data, columns) => {
  const header = columns
    .map((column) => escapeCsvValue(column.label))
    .join(",");

  const rows = data.map((item) =>
    columns
      .map((column) => escapeCsvValue(column.value(item)))
      .join(",")
  );

  return [header, ...rows].join("\n");
};

export {
  convertToCsv,
};