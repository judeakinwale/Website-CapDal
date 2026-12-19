import React, { useEffect, useMemo, useState } from "react";
import { BsSearch, BsXCircle } from "react-icons/bs";
import { FaCaretDown } from "react-icons/fa";
import { DefaultItem, VoidFn } from "@/types/default";
import { cn } from "cn";

// TODO: cache processed and cleaned item data in state in an object with ttl info as well
// TODO: write the cached data to zustand store and read from there on component mount before processing again
// TODO:
// TODO:
// TODO:

export interface TableFilter {
  query?: string;
  fromDate?: string;
  toDate?: string;
  isActive?: string;
  [key: string]: string | undefined; // ? convert all data to strings for comparison
}

const filterSelectClass = cn(
  "appearance-none bg-white border border-gray-200 text-gray-700 text-sm px-3 py-2 pr-8 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 hover:border-primary/50 cursor-pointer",
  "rounded-sm", // rounded-lg
);

const isValidFilterValue = (value: unknown): boolean => {
  if (value === undefined || value === null) return false;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
};

const filterListItems = <
  T extends Partial<DefaultItem>, // Partial<Record<string, any>></Record></DefaultItem>
>(
  items: T[],
  filter: TableFilter,
  sampleItem?: Partial<T>,
): T[] => {
  if (!items?.length) return [];

  const filterEntries = Object.entries(filter).filter(([_, value]) =>
    isValidFilterValue(value),
  );
  const hasFilters = filterEntries.length > 0;
  if (!hasFilters) return items;

  const { fromDate, toDate, query, ...rest } = filter;
  const fromMs = fromDate && new Date(fromDate).setHours(0, 0, 0, 0);
  const toMs = toDate && new Date(toDate).setHours(23, 59, 59, 999);

  const filteredItems = items.filter((item: T) => {
    const createdMs = new Date(item.createdAt!).getTime();
    const modifiedMs = new Date(item.updatedAt!).getTime();
    if (fromMs && createdMs < fromMs && modifiedMs < fromMs) return false;
    if (toMs && createdMs > toMs && modifiedMs > toMs) return false;

    for (const [key, value] of filterEntries) {
      if (!isValidFilterValue(rest[key])) continue;
      if (key === "isActive") {
        const shouldShowDrafts = String(value).toLowerCase() === "true";
        const isDraft = (item as T & { isActive?: boolean }).isActive === false;

        if (shouldShowDrafts ? !isDraft : isDraft) {
          return false;
        }

        continue;
      }

      const isBooleanField =
        key.toLowerCase()?.startsWith("is") &&
        typeof item[key as keyof T] !== "string";

      const vValue = isBooleanField
        ? String(Boolean(item[key as keyof T]))
        : String(item[key as keyof T]).toLowerCase();
      const filterValue = String(value).toLowerCase();

      if (!vValue.includes(filterValue)) {
        return false;
      }
    }

    let matches = true;
    if (query) {
      const values = Object.values(item)?.join(" ")?.toLowerCase() || "";
      matches = values.includes(query.toLowerCase());
    }
    return matches;
  });
  return filteredItems;
};

export interface FilterSelectOption {
  value: string;
  label: string;
}
export interface FilterField {
  name: string;
  internalName?: string;
  type: "text" | "select" | "date";
  options?: FilterSelectOption[];
  defaultText?: string;
}

export interface FilterFieldProps {
  field: FilterField;
  label?: React.ReactNode;
  value?: string;
  onFilterChange: (name: string, value: string) => void;
  overlay?: React.ReactNode;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
}

type FilterInputProps = FilterFieldProps &
  React.InputHTMLAttributes<HTMLInputElement>;

const FilterInput: React.FC<FilterInputProps> = ({
  field,
  label,
  value,
  onFilterChange,
  overlay,
  containerClassName,
  labelClassName,
  inputClassName,
  ...props
}) => {
  return (
    <div
      className={cn(
        "relative flex items-center", // " min-w-[180px] flex-1",
        containerClassName,
      )}
    >
      {label && (
        <label
          className={cn(
            "absolute left-2.5 top-1 z-10 text-[10px] text-gray-400 leading-none pointer-events-none select-none",
            labelClassName,
          )}
        >
          {label}
        </label>
      )}
      <div className="relative flex-1">
        {overlay}
        <input
          {...props}
          name={field.internalName || field.name}
          type={field.type}
          value={value}
          onChange={({ target: { name, value } }) =>
            onFilterChange(name, value)
          }
          className={cn(
            "w-full px-3 py-2 text-sm border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 hover:border-primary/50",
            "rounded-sm", // rounded-lg
            inputClassName,
          )}
        />
      </div>
    </div>
  );
};

type FilterSelectProps = FilterFieldProps &
  React.SelectHTMLAttributes<HTMLSelectElement>;

const FilterSelect: React.FC<FilterSelectProps> = ({
  field,
  label,
  value,
  onFilterChange,
  overlay,
  containerClassName,
  labelClassName,
  inputClassName,
  ...props
}) => {
  overlay ||= (
    <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
      <FaCaretDown />
    </span>
  );
  return (
    <div className={cn("relative flex items-center", containerClassName)}>
      {label && (
        <label
          className={cn(
            "absolute left-2.5 text-[10px] text-gray-400 top-1 leading-none pointer-events-none select-none",
            labelClassName,
          )}
        >
          {label}
        </label>
      )}
      <div className="relative flex-1">
        {overlay}
        <select
          {...props}
          name={field.internalName || field.name}
          value={value}
          onChange={({ target: { name, value } }) =>
            onFilterChange(name, value)
          }
          className={filterSelectClass}
        >
          <option value="">{field.defaultText}</option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

interface FilterFieldRendererProps extends FilterFieldProps {}

const FilterFieldRenderer: React.FC<FilterFieldRendererProps> = ({
  field,
  value,
  onFilterChange,
}) => {
  switch (field.type) {
    case "text":
    case "date":
      return (
        <div className="inline-flex items-center gap-2">
          <span className="text-xs text-gray-500 capitalize">
            {field.defaultText || field.name}
          </span>
          <FilterInput
            field={field}
            value={value}
            onFilterChange={onFilterChange}
          />
        </div>
      );
    case "select":
      return (
        <FilterSelect
          field={field}
          value={value}
          onFilterChange={onFilterChange}
        />
      );
    default:
      return;
  }
};

const defaultFilter: TableFilter = {
  query: "",
  isActive: "",
  fromDate: "",
  toDate: "",
};

interface FilterProps<T extends Partial<DefaultItem>> {
  items: T[];
  sampleItem?: Partial<T>;
  extraFilters?: FilterField[];
  setFilteredItems: React.Dispatch<React.SetStateAction<T[]>>;
}

// const Filter: React.FC<FilterProps<any>> = <T extends Partial<DefaultItem>>({
const Filter = <T extends Partial<DefaultItem>>({
  items,
  sampleItem,
  extraFilters = [],
  setFilteredItems,
}: FilterProps<T>): React.ReactElement => {
  const [filter, setFilter] = useState<TableFilter>(defaultFilter);

  const filterEntries = useMemo(
    () =>
      Object.entries(filter).filter(([_, value]) => isValidFilterValue(value)),
    [filter],
  );

  const filtered: T[] = useMemo(() => {
    return filterListItems<T>(items, filter, sampleItem);
  }, [items, filter, sampleItem]);

  useEffect(() => {
    if (!filtered.length && !items?.length) return;

    setFilteredItems(filtered);
  }, [filtered.length, items?.length, setFilteredItems]);

  // const filteredJson = tryStringify(filtered, ""); // * alternate dep for filtered.length if the contents of filtered changes often without the length changing

  // useEffect(() => {
  //   if (!items.length) return;
  //   if (!filtered.length) return;
  //   // console.log("[Shared/Filter.tsx - * useEffect] handling filtered items", { items, filtered });

  //   setFilteredItems(filtered);
  // }, [filtered, items, setFilteredItems]);

  const updateFilter = (
    key: string,
    value?: string | number | boolean,
  ): void => {
    setFilter((prev) => ({
      ...prev,
      [key]: String(value || "").trim(),
    }));
  };

  const resetFilters: VoidFn = () => setFilter(defaultFilter);

  const hasActiveFilters = filterEntries.length > 0;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3 border border-gray-100 px-2 py-1 shadow-sm",
        "rounded-sm", // rounded-2xl
      )}
      style={{ animation: "fadeSlideIn 0.45s ease both" }}
    >
      {/* Search */}
      <FilterInput
        field={{ name: "query", type: "text" }}
        value={filter.query}
        onFilterChange={updateFilter}
        placeholder="Search …"
        overlay={
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <BsSearch size={14} />
          </span>
        }
        inputClassName="pl-8"
        containerClassName="min-w-[180px] flex-1"
      />

      {/* Is Draft */}
      <FilterSelect
        field={{
          name: "isActive",
          type: "select",
          defaultText: "Show Drafts",
          options: [
            { value: "true", label: "Yes" },
            { value: "false", label: "No" },
          ],
        }}
        value={filter.isActive}
        onFilterChange={updateFilter}
      />

      {extraFilters.map((field) => (
        <FilterFieldRenderer
          key={field.internalName || field.name}
          field={field}
          value={filter[field.internalName || field.name]}
          onFilterChange={updateFilter}
        />
      ))}

      {/* Date range */}
      <div className="flex items-center gap-1.5">
        <FilterInput
          field={{ name: "fromDate", type: "date" }}
          value={filter.fromDate}
          label="From"
          max={filter.toDate || undefined}
          onFilterChange={updateFilter}
          inputClassName="pt-3"
          containerClassName="min-w-[150px]"
        />
        <span className="text-gray-300 text-sm select-none">&mdash;</span>
        <FilterInput
          field={{ name: "toDate", type: "date" }}
          value={filter.toDate}
          label="To"
          min={filter.fromDate || undefined}
          onFilterChange={updateFilter}
          inputClassName="pt-3"
          containerClassName="min-w-[150px]"
        />
      </div>

      {/* Clear filters + result count */}
      <div className="flex items-center gap-3 ml-auto">
        <span className="text-xs text-gray-500 whitespace-nowrap">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </span>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className={cn(
              "flex items-center gap-1.5 text-xs text-primary border border-primary/40 px-3 py-1.5 hover:bg-primary hover:text-white transition-all duration-200",
              "rounded-sm", // rounded-full
            )}
            style={{ animation: "fadeSlideIn 0.2s ease both" }}
          >
            <BsXCircle size={12} />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};

export default Filter;
