import { z } from "zod";

export function interfaceKeysToArray(
  keys: string[],
  labelKey: string = "label",
  valueKey: string = "value",
): Array<Record<string, string>> {
  return keys.map((key) => {
    const label = key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase());
    return {
      [labelKey]: label,
      [valueKey]: key,
    };
  });
}

// For react hook form
const defNumTypeError = "Must be a Number";
export const preFn = <T = any>(val: T) => (!val ? undefined : val) as T; // (val: unknown) => (!val ? undefined : val);
export const boolPreFn = (val: boolean) => val === true;

// -----

export const optionalString = z.preprocess(
  preFn<string | undefined>,
  z.string().optional(),
);
// export const optionalString = z.string().optional().transform(preFn);
// export const optionalNumber = z.preprocess(
//   preFn,
//   z.number({ coerce: true }).optional(),
// );
export const optionalNumber = z.preprocess(
  preFn<number | undefined>,
  z.coerce.number<number>({ error: "Must be a number" }).optional(),
);
export const optionalBoolean = z.preprocess(
  preFn<boolean | undefined>,
  z.boolean().optional(),
);
export const optionalDate = z.coerce
  .date<Date>({ error: "Must be a date" })
  .optional(); // .transform((v) => v?.toISOString());
export const optionalAny = z.preprocess(preFn, z.any().optional());
export const optionalEnum = <T extends z.util.EnumLike>(enumVal: T) =>
  z.preprocess(preFn<T[keyof T] | undefined>, z.enum(enumVal).optional()); // z.preprocess(preFn, z.enum(enumVal).optional());

// -----

export const requiredString = (message?: string) => {
  return z.string().min(1, message);
};
export const requiredNumber = (message?: string) => {
  // return z.coerce.number().min(0, message);
  return z.coerce.number<number>({
    error: (issue) => (issue.input === undefined ? message : defNumTypeError),
  });
};
export const requiredBoolean = (message?: string) => {
  return z.coerce.boolean<boolean>().refine(boolPreFn, {
    message: message,
  });
};
export const requiredDate = (message?: string) => {
  return z.coerce.date<Date>({
    error: (issue) => (issue.input === undefined ? message : "Must be a date"),
  }); // .transform((v) => v.toISOString());
};
export const requiredAny = (message?: string) => {
  return z.any().refine((val) => val ?? false, {
    message: message,
  });
};
export const requiredEnum = <T extends z.util.EnumLike>(
  enumVal: T,
  message?: string,
) => z.enum(enumVal, { error: message });

// -----

export const conditionRequiredString = (
  condition: boolean,
  message?: string,
) => {
  return condition ? requiredString(message) : optionalString;
};
export const conditionRequiredNumber = (
  condition: boolean,
  message?: string,
) => {
  return condition ? requiredNumber(message) : optionalNumber;
};
export const conditionRequiredBoolean = (
  condition: boolean,
  message?: string,
) => {
  return condition ? requiredBoolean(message) : optionalBoolean;
};
export const conditionRequiredDate = (condition: Date, message?: string) => {
  return condition ? requiredDate(message) : optionalDate;
};
export const conditionRequiredAny = (condition: boolean, message?: string) => {
  return condition ? requiredAny(message) : optionalAny;
};
export const conditionRequiredEnum = <T extends z.util.EnumLike>(
  condition: boolean,
  enumVal: T,
  message?: string,
) => {
  return condition ? requiredEnum(enumVal, message) : optionalEnum(enumVal);
};

// -----

export const linkSchema = z.object({
  title: optionalString,
  url: requiredString("URL is required"),
  description: optionalString,
  order: optionalNumber,
});

export const imageSchema = z.object({
  title: optionalString,
  url: requiredString("Image URL is required"),
  description: optionalString,
  size: optionalNumber,
  mimeType: optionalString,
  order: optionalNumber,
});

export const bulletPointSchema = z.object({
  title: requiredString("Title is required"),
  description: optionalString,
  icon: optionalString,
  order: optionalNumber,
});

// -----
// For react hook form
