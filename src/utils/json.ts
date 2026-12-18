export const tryParse = <T>(
  value: string,
  defaultValue: T | any = undefined,
): T => {
  if (!value) return defaultValue;
  try {
    return JSON.parse(value) as T;
  } catch (error: any) {
    console.error(`Error parsing JSON: ${error?.message}`);
    return defaultValue;
  }
};

export const tryStringify = (
  value: any,
  defaultValue?: string,
): string | undefined => {
  try {
    return JSON.stringify(value) as string;
  } catch (error) {
    console.error(`Error stringifying value: ${error}`);
    return defaultValue;
  }
};
