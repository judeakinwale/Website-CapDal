import React, { Fragment, useEffect, useRef, useState } from "react";
import { saveAs } from "file-saver";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import { UserOptions } from "jspdf-autotable";

declare module "jspdf" {
  interface jsPDF {
    autoTable: (options: UserOptions) => jsPDF;
  }
}
import { FaEllipsisH } from "react-icons/fa";
import { ColumnConfig, exportToExcel } from "../utils/excel";
import { AdminButton } from "@/components/common/admin-button";

export interface TableAction {
  label: string;
  name: string;
  icon?: React.ReactNode;
  onClick: (item: any) => void;
  index?: number;
  hidden?: (item: any) => boolean;
  disabled?: (item: any) => boolean;
}

export interface TableColumn {
  title: string;
  field?: string;
  render?: (item: any, index?: number) => React.ReactNode;
}

export interface CustomTableProps {
  data?: any[];
  columns?: TableColumn[];
  title?: string;
  showCheckbox?: boolean;
  showFilter?: boolean;
  selectID?: string;
  onSelectedRowsChange?: (selectedRows: any[]) => void;
  clearSelections?: boolean;
  actions?: (item: any) => TableAction[];
  paperOrientation?: "landscape" | "portrait" | "p" | "l";
  paperSize?: string;
  filename?: string;
  reverseAction?: boolean;
  actionsStyle?: "dropdown" | "icons";
  exportBtns?: boolean;
  displaySearch?: boolean;
  extraFilters?: boolean;
  filter?: React.ReactNode;
  excelColumnConfig?: ColumnConfig[];
  excelSheetName?: string;
}

/**
 * A customizable table component with various features like pagination, filtering, sorting, and data export.
 *
 * @component
 * @param {Object} props - The component props
 * @param {Array} [props.data=[]] - The data to be displayed in the table
 * @param {Array} [props.columns=[]] - Array of column configurations. Each column should have {title, field, render?}
 * @param {string} [props.title=''] - Table title
 * @param {boolean} [props.showCheckbox=false] - Whether to show checkboxes for row selection
 * @param {boolean} [props.showFilter=false] - Whether to show filter inputs for columns
 * @param {string} [props.selectID='_id'] - The unique identifier field for rows
 * @param {Function} props.onSelectedRowsChange - Callback fired when selected rows change
 * @param {boolean} props.clearSelections - Flag to clear all row selections
 * @param {Function} props.actions - Function that returns array of actions for each row
 * @param {('landscape'|'portrait')} [props.paperOrientation='landscape'] - PDF export orientation
 * @param {string} [props.paperSize='a4'] - PDF paper size
 * @param {string} [props.filename='download'] - Default filename for exports
 * @param {boolean} [props.reverseAction=false] - Whether to show actions column on left side
 * @param {boolean} [props.exportBtns=true] - Whether to show export buttons
 * @param {boolean} [props.displaySearch=false] - Whether to show search input
 * @param {boolean} [props.extraFilters=false] - enables or disables status filtering
 * @param {React.ReactNode} [props.filter = <></>] - rendered filter component
 *
 *
 * @returns {JSX.Element} A table component with pagination, filtering, and export capabilities
 *
 * @example
 * const columns = [
 *   { title: 'Name', field: 'name' },
 *   { title: 'Age', field: 'age' }
 * ];
 * const data = [
 *   { id: 1, name: 'John', age: 30 },
 *   { id: 2, name: 'Jane', age: 25 }
 * ];
 *
 * <CustomTable
 *   data={data}
 *   columns={columns}
 *   showCheckbox={true}
 *   selectID="id"
 *   onSelectedRowsChange={(selectedRows) => console.log(selectedRows)}
 * />
 */
// TODO: add option for show seria number
const CustomTable: React.FC<CustomTableProps> = ({
  data = [],
  columns = [],
  title = "",
  showCheckbox = false,
  showFilter = false,
  selectID = "_id",
  onSelectedRowsChange,
  clearSelections,
  actions,
  paperOrientation = "landscape",
  paperSize = "a4",
  filename = "download",
  reverseAction = false,
  actionsStyle = "dropdown",
  exportBtns = true,
  displaySearch = false,
  // extraFilters = false,
  filter, // TODO: integrate this properly into this or use the shadcn table instead
  excelColumnConfig,
  excelSheetName = "Sheet1",
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filterValues, setFilterValues] = useState<Record<string, any>>({});
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRefs = useRef<Record<string, any>>({});

  const getColumnValue = (item: any, field: any) => {
    const fieldKeys = field?.split(".");
    let value = item;
    for (const key of fieldKeys) {
      value = value[key];
      if (!value) {
        break;
      }
    }
    return value;
  };

  const filteredData = data?.filter((item) => {
    const matchesSearchQuery = Object?.values(item).some((value) => {
      if (typeof value === "string") {
        return value?.toLowerCase()?.includes(searchQuery?.toLowerCase());
      }
      return false;
    });

    const getFieldByPath = (object: any, path: any) => {
      const properties = path?.split(".");
      return properties.reduce(
        (value: any, property: any) => value?.[property],
        object,
      );
    };

    const matchesFilters = Object?.entries(filterValues).every(
      ([field, filterValue]) => {
        const itemValue = getFieldByPath(item, field);
        return itemValue !== undefined && itemValue !== null
          ? typeof itemValue === "string" &&
              itemValue.toLowerCase()?.includes(filterValue.toLowerCase())
          : true;
      },
    );

    return matchesSearchQuery && matchesFilters;
  });

  const handleSearchChange = (e: any) => {
    setCurrentPage(1);
    setSearchQuery(e.target.value);
  };

  const handleFilterChange = (e: any, field: any) => {
    const value = e.target.value;
    setFilterValues((prevFilterValues) => ({
      ...prevFilterValues,
      [field]: value,
    }));
    setCurrentPage(1);
  };

  const handlePageChange = (page: any) => {
    setCurrentPage(page);
  };

  const handleRowSelect = (rowId: any, isSelected: any) => {
    const updatedSelectedRows = isSelected
      ? [...selectedRows, rowId]
      : selectedRows.filter((id) => id !== rowId);

    setSelectedRows((prevSelectedRows) => {
      if (isSelected) {
        return [...prevSelectedRows, rowId];
      } else {
        return prevSelectedRows?.filter((id) => id !== rowId);
      }
    });
    onSelectedRowsChange?.(updatedSelectedRows);
  };

  const selectAllRows = () => {
    const allRowIds = filteredData?.map((item) => item[selectID]);
    setSelectedRows(allRowIds);
  };

  const clearSelectedRows = () => {
    setSelectedRows([]);
  };

  const totalPages = Math.ceil(filteredData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedData = filteredData?.slice(startIndex, endIndex);

  const downloadPDF = () => {
    const doc = new jsPDF({
      orientation: paperOrientation,
      format: paperSize,
    });

    const tableData = displayedData.map((item, itemIndex) => {
      const rowData = columns.map((column) => {
        if (column.render) {
          return column.render(item, itemIndex); // Use the render function if available
        } else {
          return getColumnValue(item, column.field);
        }
      });
      return rowData;
    });

    const tableHead = columns.map((column) => column.title);

    doc.autoTable({
      head: [tableHead],
      body: tableData,
    });

    doc.save(`${filename}.pdf`);
  };

  const downloadCSV = () => {
    const csvContent = `${columns
      .map((column) => column.title)
      .join(",")}\n${displayedData
      .map((item, itemIndex) =>
        columns
          .map((column) => {
            if (column.render) {
              return column.render(item, itemIndex); // Use the render function if available
            } else {
              return getColumnValue(item, column.field);
            }
          })
          .join(","),
      )
      .join("\n")}`;

    const csvBlob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(csvBlob, `${filename}.csv`);
  };

  const handleExcelExport = () => {
    const exportConfig: ColumnConfig[] =
      excelColumnConfig ||
      columns?.map((c) => ({
        key: c.field!,
        label: c.title,
        type: "string",
      }));
    exportToExcel(data, exportConfig, filename, excelSheetName);
  };

  useEffect(() => {
    if (clearSelections) {
      setSelectedRows([]);
    }
  }, [clearSelections]);

  const handleDropdownToggle = (rowId: any) => {
    setActiveDropdown(activeDropdown === rowId ? null : rowId);
  };

  const handleDropdownClose = () => {
    setActiveDropdown(null);
  };

  const renderActionsDropdown = (item: any) => {
    const validActions = actions?.(item) || [];

    if (actionsStyle === "icons")
      return (
        <div
          // className={styles.dropdown}
          className={`w-fit min-w-20 min-h-5 flex`}
          ref={(el) => (dropdownRefs.current[item[selectID]] = el as any)}
        >
          <div
            // className={styles.dropdownMenu}
            className={`w-full flex gap-2 p-1`}
          >
            {validActions?.map((action) => {
              const isHidden = action.hidden?.(item);
              const isDisabled = action.disabled?.(item);
              if (isHidden) return <></>;
              return (
                <div
                  key={action.name}
                  // className={styles.dropdownItem}
                  className={`w-fit cursor-pointer`}
                  onClick={() => {
                    if (!isDisabled) action.onClick(item);
                  }}
                >
                  {action.icon}
                </div>
              );
            })}
          </div>
        </div>
      );

    if (actionsStyle === "dropdown")
      return (
        <div
          className="relative inline-block"
          ref={(el) => (dropdownRefs.current[item[selectID]] = el as any)}
        >
          <span
            className="p-2 bg-[#f2f2f2] border-none cursor-pointer"
            onClick={() => handleDropdownToggle(item[selectID])}
          >
            <FaEllipsisH />
          </span>
          {activeDropdown === item[selectID] && (
            <div className="absolute top-full left-0 z-[9999] flex flex-col min-w-[120px] p-2 bg-white shadow-[0_2px_5px_rgba(0,0,0,0.1)]">
              {validActions?.map((action) => (
                <div
                  key={action.name}
                  className="px-2 py-1 cursor-pointer hover:bg-[#f2f2f2]"
                  onClick={() => {
                    action.onClick(item);
                    handleDropdownClose();
                  }}
                >
                  {action.name}
                </div>
              ))}
            </div>
          )}
        </div>
      );
  };

  useEffect(() => {
    const handleOutsideClick = (event: any) => {
      if (
        !Object?.values(dropdownRefs?.current)?.some((ref) =>
          ref?.contains(event?.target),
        )
      ) {
        handleDropdownClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const renderColumnValue = (item: any, column: any, itemIndex: number) => {
    if (column.render) {
      return column?.render(item, itemIndex);
    } else {
      return getColumnValue(item, column.field);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {title && (
        <div
          style={{
            textAlign: "center",
            fontSize: "1.2rem",
            fontWeight: "600",
          }}
        >
          {title}
        </div>
      )}
      {(displaySearch || exportBtns) && (
        <div className="w-full flex justify-end items-center">
          {displaySearch && (
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search"
              style={{
                padding: "8px",
                border: "none",
                borderRadius: "4px",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.12)",
                marginRight: "20px",
              }}
            />
          )}
          {exportBtns && (
            <>
              <div className="flex items-center gap-4">
                <AdminButton
                  variant="secondary-outline"
                  className="capitalize"
                  onClick={downloadPDF}
                >
                  Export PDF
                </AdminButton>
                <AdminButton
                  variant="secondary"
                  className="capitalize"
                  onClick={handleExcelExport}
                >
                  Export Excel
                </AdminButton>
              </div>
              {/* <button
              type="button"
              onClick={downloadPDF}
              style={{
                marginLeft: "8px",
                padding: "8px 16px",
                border: "none",
                borderRadius: "4px",
                backgroundColor: "#cd2b24",
                color: "white",
                fontWeight: 500,
                cursor: "pointer",
                marginRight: "20px",
              }}
            >
              Download as PDF
            </button> */}
              {/* <button
              type="button"
              onClick={downloadCSV}
              style={{
                marginLeft: "8px",
                padding: "8px 16px",
                border: "none",
                borderRadius: "4px",
                backgroundColor: "#000",
                color: "white",
                fontWeight: 500,
                cursor: "pointer",
                boxShadow: "0 2px 5px rgba(3, 0, 0, 0.5)",
              }}
            >
              Download as CSV
            </button> */}
              {/* <button
              type="button"
              onClick={handleExcelExport}
              style={{
                marginLeft: "8px",
                padding: "8px 16px",
                border: "none",
                borderRadius: "4px",
                backgroundColor: "#000",
                color: "white",
                fontWeight: 500,
                cursor: "pointer",
                boxShadow: "0 2px 5px rgba(3, 0, 0, 0.5)",
              }}
            >
              Download as Excel
            </button> */}
            </>
          )}
        </div>
      )}

      {filter && <div className="w-full">{filter}</div>}

      <div className="w-full flex flex-col overflow-x-auto overflow-y-auto">
        <table
          className="w-full border-collapse"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              {reverseAction && (
                <Fragment>
                  {actions && (
                    <th
                      style={{
                        padding: "16px",
                        borderBottom: "1px solid rgba(224, 224, 224, 1)",
                        textAlign: "left",
                        backgroundColor: "rgba(0, 0, 0, 0.04)",
                        fontWeight: 600,
                      }}
                    >
                      Actions
                    </th>
                  )}
                </Fragment>
              )}
              {showCheckbox && (
                <th
                  style={{
                    padding: "16px",
                    borderBottom: "1px solid rgba(224, 224, 224, 1)",
                    textAlign: "left",
                    backgroundColor: "rgba(0, 0, 0, 0.04)",
                    fontWeight: 600,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedRows.length === filteredData.length}
                    onChange={() =>
                      selectedRows.length === filteredData.length
                        ? clearSelectedRows()
                        : selectAllRows()
                    }
                  />
                </th>
              )}

              {columns.map((column, i) => (
                <th
                  key={i}
                  style={{
                    padding: "16px",
                    borderBottom: "1px solid rgba(224, 224, 224, 1)",
                    textAlign: "left",
                    backgroundColor: "rgba(0, 0, 0, 0.04)",
                    fontWeight: 600,
                  }}
                >
                  {column.title}
                  {showFilter && (
                    <input
                      type="text"
                      value={filterValues[column.field!] || ""}
                      onChange={(e) => handleFilterChange(e, column.field)}
                      placeholder={`Filter ${column.title}`}
                      style={{ width: "100%" }}
                    />
                  )}
                </th>
              ))}
              {!reverseAction && (
                <Fragment>
                  {actions && (
                    <th
                      style={{
                        padding: "16px",
                        borderBottom: "1px solid rgba(224, 224, 224, 1)",
                        textAlign: "left",
                        backgroundColor: "rgba(0, 0, 0, 0.04)",
                        fontWeight: 600,
                      }}
                    >
                      Actions
                    </th>
                  )}
                </Fragment>
              )}
            </tr>
          </thead>
          <tbody>
            {displayedData.map((item, itemIndex) => (
              <tr key={itemIndex}>
                {reverseAction && (
                  <Fragment>
                    {actions && (
                      <td
                        style={{
                          padding: "16px",
                          borderBottom: "1px solid rgba(224, 224, 224, 1)",
                          textAlign: "left",
                        }}
                      >
                        {renderActionsDropdown(item)}
                      </td>
                    )}
                  </Fragment>
                )}
                {showCheckbox && (
                  <td
                    style={{
                      padding: "16px",
                      borderBottom: "1px solid rgba(224, 224, 224, 1)",
                      textAlign: "left",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(item[selectID])}
                      onChange={(e) =>
                        handleRowSelect(item[selectID], e.target.checked)
                      }
                    />
                  </td>
                )}
                {columns.map((column, i) => (
                  <td
                    key={i}
                    style={{
                      padding: "16px",
                      borderBottom: "1px solid rgba(224, 224, 224, 1)",
                      textAlign: "left",
                    }}
                  >
                    {renderColumnValue(item, column, itemIndex)}
                  </td>
                ))}
                {!reverseAction && (
                  <Fragment>
                    {actions && (
                      <td
                        style={{
                          padding: "16px",
                          borderBottom: "1px solid rgba(224, 224, 224, 1)",
                          textAlign: "left",
                        }}
                      >
                        {renderActionsDropdown(item)}
                      </td>
                    )}
                  </Fragment>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="w-full flex justify-end items-center gap-4 py-4">
        <select
          style={{
            padding: "8px",

            border: "none",
            borderRadius: "4px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.12)",
            marginRight: "20px",
          }}
          onChange={(e: any) => {
            const countStr = e.target.value;
            const count = Number(countStr);
            localStorage.setItem("table__itemsPerPage", countStr);
            setItemsPerPage(count);
          }}
          value={itemsPerPage}
        >
          <option value="5">5 Rows</option>
          <option value="10">10 Rows</option>
          <option value="20">20 Rows</option>
          <option value="50">50 Rows</option>
          <option value="100">100 Rows</option>
        </select>
        <AdminButton
          variant="secondary"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </AdminButton>
        {/* <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
          style={{
            marginRight: "8px",
            padding: "8px 16px",
            border: "none",
            borderRadius: "4px",
            backgroundColor: currentPage === 1 ? "gray" : "#000",
            color: "white",
            fontWeight: 500,
            cursor: "pointer",
            boxShadow: "0 2px 5px rgba(0, 0, 0, 0.5)",
          }}
        >
          Previous
        </button> */}
        <span style={{ fontWeight: "bold", fontSize: 10 }}>
          {" "}
          {itemsPerPage * currentPage - itemsPerPage + 1} -{" "}
          {filteredData.length <= itemsPerPage
            ? filteredData?.length
            : itemsPerPage * currentPage}{" "}
          of {filteredData?.length}
        </span>

        {/* <span style={{ fontWeight: "bold" }}>{totalPages}</span> */}
        <AdminButton
          variant="primary"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Next
        </AdminButton>
        {/* <button
          type="button"
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => handlePageChange(currentPage + 1)}
          style={{
            marginLeft: "8px",
            padding: "8px 16px",
            border: "none",
            borderRadius: "4px",
            backgroundColor:
              currentPage === totalPages || totalPages === 0
                ? "gray"
                : "#cd2b24", // : "#EE8B14",
            fontWeight: 500,
            cursor: "pointer",
            boxShadow: "0 2px 5px rgba(255, 294, 0, 0.8)",
            color: currentPage === totalPages ? "white" : "white",
          }}
        >
          Next
        </button> */}
      </div>
    </div>
  );
};

export default CustomTable;
