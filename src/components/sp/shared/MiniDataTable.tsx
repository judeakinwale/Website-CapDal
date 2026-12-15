import React, { useState, useEffect } from "react";

type Column = {
  label: string;
  key: string;
  render?: (value: any, row: any) => React.ReactNode;
};

type Action = {
  icon: React.ReactNode;
  onClick: (row: any) => void;
  tooltip?: string;
};

type MiniDataTableProps = {
  columns: Column[];
  data: any[];
  actions?: Action[];
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  itemsPerPage?: number;
};

const MiniDataTable: React.FC<MiniDataTableProps> = ({
  columns,
  data,
  actions = [],
  page,
  totalPages,
  onPageChange,
  itemsPerPage = 5,
}) => {
  const [internalPage, setInternalPage] = useState(1);

  const isExternalControl =
    typeof page === "number" && typeof onPageChange === "function";
  const currentPage = isExternalControl ? page! : internalPage;

  const paginatedData = isExternalControl
    ? data
    : data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const computedTotalPages = isExternalControl
    ? totalPages || 1
    : Math.ceil(data.length / itemsPerPage);

  const handlePageChange = (pg: number) => {
    if (isExternalControl) {
      onPageChange!(pg);
    } else {
      setInternalPage(pg);
    }
  };

  useEffect(() => {
    // Reset to first page if data length changes
    if (!isExternalControl) {
      setInternalPage(1);
    }
  }, [data.length]);

  return (
    <div className="min-h-[456px] flex flex-col justify-between">
      <div className="w-full bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-6 py-3">
                  {col.label}
                </th>
              ))}
              {actions.length > 0 && <th className="px-6 py-3">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, idx) => (
              <tr
                key={idx}
                className="border-b hover:bg-secondary/5 transition duration-150"
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4 whitespace-nowrap">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="px-6 py-4 flex items-center space-x-3">
                    {actions.map((action, index) => (
                      <button
                        key={index}
                        onClick={() => action.onClick(row)}
                        className="text-blue-600 hover:text-blue-800"
                        title={action.tooltip}
                      >
                        {action.icon}
                      </button>
                    ))}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex justify-center items-center border-t p-4 space-x-1 text-sm text-gray-600">
        <button
          onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-30"
        >
          &lt;
        </button>

        {Array.from({ length: computedTotalPages }, (_, i) => i + 1).map(
          (pg) => (
            <button
              key={pg}
              onClick={() => handlePageChange(pg)}
              className={`px-3 py-1 rounded ${
                pg === currentPage
                  ? "bg-gray-300 font-bold"
                  : "hover:bg-gray-100"
              }`}
            >
              {pg}
            </button>
          ),
        )}

        <button
          onClick={() =>
            handlePageChange(Math.min(currentPage + 1, computedTotalPages))
          }
          disabled={currentPage === computedTotalPages}
          className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-30"
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default MiniDataTable;
