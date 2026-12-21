// TODO: review this, confirm it's needed

import { SelectOption } from "@/components/form/form-fields";

// ----- sp
const defaultDeleteKeys: string[] = [
  // "_id"
];

export const cleanItem = <T extends Record<string, any>>(
  item: T,
  sampleItem?: Partial<T>, // sampleItem keys are the allowed keys
  deleteKeys: string[] = defaultDeleteKeys, // keys that should always be deleted from item
): T => {
  const allowedKeys = new Set(Object.keys(sampleItem || {}));
  const deleteKeySet = new Set(deleteKeys || []);

  const cleanedItem = Object.fromEntries(
    Object.entries(item).filter(([key, value]) => {
      if (deleteKeySet.size && deleteKeySet.has(key)) return false;
      if (value === undefined || value === null || value === "") return false;
      if (allowedKeys.size && !allowedKeys.has(key)) return false;
      return true;
    }),
  ) as T;

  return cleanedItem;
};

export const getOptionsFromItems = <T extends Record<string, any>>(
  list: T[] = [],
  property: keyof T = "title",
  filterFn?: (val: T) => boolean,
  displayedKeyFn?: (i: T) => string,
): SelectOption[] => {
  if (filterFn) list = list.filter(filterFn);

  return list?.map((val) => ({
    label: displayedKeyFn?.(val) || String(val[property]),
    value: String(val[property]),
  }));
};
// -----
