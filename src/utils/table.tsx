/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ReactNode, useMemo } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import { TableAction } from "@/components/sp/shared/Table";
import { FixedLengthArray } from "@/types/default";
import { truncateText } from "./text";
import { formatDateToLocale } from "./date";
import { tryParse } from "./json";

// TODO: move this to part of the mtforms_ts table module

export type TableActionType = "View" | "Edit" | "Delete";
export type TableActionIcons = Record<TableActionType, ReactNode>;
export type TableActionConfig = Record<TableActionType, Partial<TableAction>>;

export type TableColumn = {
  title: string;
  field: string;
  render?: (rowData: Record<string, any>) => ReactNode;
};

export const booleanIcons: FixedLengthArray<ReactNode, 2> = [
  <FaCheck className="text-green-500" key={"yes"} />,
  <FaTimes className="text-red-500" key={"no"} />,
];

export const removeActionIcon = (
  <div className=" w-fit px-2 py-1 text-primary font-semibold border-2 border-primary rounded-full">
    Remove
  </div>
);

export const actionIcons: TableActionIcons = {
  View: (
    <div className=" w-fit px-2 py-1 bg-primary text-white font-semibold border-2 border-darkPrimary rounded-full">
      View
    </div>
  ),
  Edit: (
    <div className=" w-fit px-2 py-1 text-darkSecondary font-semibold border-2 border-darkSecondary rounded-full">
      Edit
    </div>
  ),
  Delete: (
    <div className=" w-fit px-2 py-1 text-primary font-semibold border-2 border-primary rounded-full">
      Delete
    </div>
  ),
};

type RenderKVProps = {
  entries: [string, unknown][];
};

export const RenderKeyValues: React.FC<RenderKVProps> = ({ entries }) => {
  return (
    <div className="flex flex-col gap-1">
      {entries.map(([key, value]) => (
        <div key={key} className="flex gap-2">
          <span className="font-semibold">{key}:</span>
          <span>{String(value)}</span>
        </div>
      ))}
    </div>
  );
};

// column factory ----------------------------------------------------------

export const getTableActions = (
  extraActions: TableAction[] = [],
  config: TableActionConfig,
): TableAction[] =>
  [
    {
      label: "View",
      name: "View",
      icon: actionIcons.View,
      index: 10,
      ...config.View,
    } as TableAction,
    {
      label: "Edit",
      name: "Edit",
      icon: actionIcons.Edit,
      index: 20,
      ...config.Edit,
    } as TableAction,
    {
      label: "Delete",
      name: "Delete",
      icon: actionIcons.Delete,
      index: 30,
      ...config.Delete,
    } as TableAction,
    ...extraActions,
  ].sort((a, b) => (a.index || 0) - (b.index || 0));

export const makeTextColumn = (
  title: string,
  field: string,
  textLength: number = 50,
  isUrl: boolean = false,
  modifierFn?: (value: unknown) => string,
): TableColumn => ({
  title,
  field,
  render: (rowData) => {
    let text = String(rowData?.[field] || "");
    if (modifierFn) text = modifierFn(text);
    text = truncateText(text, textLength);
    if (!isUrl) return text;
    return (
      <a href={text} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    );
  },
});

export const makeDateColumn = (
  title: string,
  field: string,
  includeTime?: boolean,
): TableColumn => ({
  title,
  field,
  render: (rowData) => formatDateToLocale(rowData?.[field], includeTime),
});

export const makeBooleanColumn = (
  title: string,
  field: string,
  icons: FixedLengthArray<ReactNode, 2> = ["Yes", "No"],
  reverseCheck = false,
): TableColumn => ({
  title,
  field,
  render: (rowData) => {
    const checkValue = reverseCheck ? !rowData?.[field] : rowData?.[field];
    return Boolean(checkValue) ? icons?.[0] : icons?.[1];
  },
});

export const makeJSONColumn = (title: string, field: string): TableColumn => ({
  title,
  field,
  render: (rowData) => {
    const entries = Object.entries(
      tryParse<Record<string, unknown>>(rowData?.[field], {}),
    );
    return <RenderKeyValues entries={entries} />;
  },
});

export const makeImageColumn = (
  title: string,
  field: string,
  isJSON?: boolean,
  multiple?: boolean,
): TableColumn => ({
  title,
  field,
  render: (rowData) => {
    const value = rowData?.[field];
    if (!value) return "";

    if (typeof value !== "string") return value.length;

    let imgUrls: string[] = [];
    if (multiple && isJSON) {
      imgUrls = tryParse<string[]>(value, []).filter(Boolean);
    } else if (multiple) {
      imgUrls = value.split(",").map((url: any) => url.trim());
    } else {
      imgUrls = [value];
    }

    return imgUrls?.map((url: string) => (
      <img
        key={url}
        src={url}
        alt={url}
        className="w-10 h-10 object-cover rounded"
      />
    ));
  },
});
