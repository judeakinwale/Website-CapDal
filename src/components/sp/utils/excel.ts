import * as XLSX from "xlsx";

export type ColumnTypes =
  | "number"
  | "currency"
  | "percentage"
  | "boolean"
  | "date"
  | "string";

export interface ColumnConfig {
  key: string;
  label: string;
  type: ColumnTypes;
  format?: string;
}

// Convert JavaScript values into Excel-compatible cell values.
const formatCellValue = (
  value: any,
  type: ColumnTypes = "string",
  format?: string,
) => {
  if (value === null || value === undefined || value === "") {
    return { v: "", t: "s" };
  }

  switch (type) {
    case "number":
      return {
        v: Number(value),
        t: "n",
        z: format, // "#,##0.00",
      };

    case "currency":
      return {
        v: Number(value),
        t: "n",
        z: format || '"₦"#,##0.00',
      };

    case "percentage":
      return {
        v: Number(value),
        t: "n",
        z: "0.00%",
      };

    case "boolean":
      return {
        v: Boolean(value),
        t: "b",
      };

    case "date": {
      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        console.log(
          "[utils/excel.ts - formatCellValue] date.getTime() is not a number",
          { date, value },
        );
        return { v: String(value), t: "s" };
      }

      // Excel date serial number.
      const excelDate =
        Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) /
          86400000 +
        25569;

      return {
        v: excelDate,
        t: "n",
        z: "dd/mm/yyyy",
      };
    }

    case "string":
    default:
      return {
        v: String(value),
        t: "s",
      };
  }
};

// Generate worksheet from data and configuration.
const createWorksheet = (
  data: Record<string, any>,
  config: ColumnConfig[],
): XLSX.WorkSheet => {
  const headers = config.map((column) => column.label);

  const rows = data.map((item: any) =>
    config.map((column) => formatCellValue(item[column.key], column.type)),
  );

  const worksheet = XLSX.utils.aoa_to_sheet([headers, ...rows]);

  // // requires  xlsx-js-style  (an xlsx fork) for working styling
  // Style header row
  config.forEach((column, index) => {
    const cellAddress = XLSX.utils.encode_cell({
      r: 0,
      c: index,
    });

    worksheet[cellAddress].s = {
      fill: {
        patternType: "solid",
        fgColor: { rgb: "4472C4" },
      },
      font: {
        bold: true,
        color: { rgb: "FFFFFF" },
        sz: 12,
      },
      alignment: {
        horizontal: "center",
        vertical: "center",
      },
    };
  });

  // Set header row height
  worksheet["!rows"] = [{ hpt: 25 }];

  // Automatically adjust column widths.
  worksheet["!cols"] = config.map((column) => ({
    wch: Math.max(column.label.length + 15, 20), // + 3, 15
  }));

  return worksheet;
};

// Main export function.
export const exportToExcel = (
  data: Record<string, any>,
  config: ColumnConfig[],
  fileName: string = "export",
  sheetName: string = "Sheet1",
): void => {
  if (!Array.isArray(data) || !Array.isArray(config)) {
    throw new Error("Data and configuration must be arrays.");
  }

  if (!config.length) {
    throw new Error("Export configuration cannot be empty.");
  }

  if (!data.length) {
    throw new Error("There is no data to export.");
  }

  const worksheet = createWorksheet(data, config);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName.slice(0, 31));

  // Ensure the filename has an .xlsx extension.
  const finalFileName = fileName.endsWith(".xlsx")
    ? fileName
    : `${fileName}.xlsx`;

  // Generate and trigger browser download.
  XLSX.writeFile(workbook, finalFileName);
};

// -----

export const sampleExportConfig: ColumnConfig[] = [
  {
    key: "id",
    label: "User ID",
    type: "number",
  },
  {
    key: "firstName",
    label: "First Name",
    type: "string",
  },
  {
    key: "lastName",
    label: "Last Name",
    type: "string",
  },
  {
    key: "email",
    label: "Email Address",
    type: "string",
  },
  {
    key: "age",
    label: "Age",
    type: "number",
  },
  {
    key: "salary",
    label: "Annual Salary",
    type: "currency",
  },
  {
    key: "isActive",
    label: "Active Status",
    type: "boolean",
  },
  {
    key: "dateJoined",
    label: "Date Joined",
    type: "date",
  },
];
