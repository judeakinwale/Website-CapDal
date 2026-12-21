import { toast } from "sonner";
import type { VoidFn } from "@/types/default";

export const successAlert = (message: string) => {
  toast.success(message);
};

export const errorAlert = (message: string) => {
  toast.error(message);
};

// confirmation modals -------------------------------------------------------

export type ConfirmIcon = "warning" | "error" | "success" | "info";

export interface ConfirmActionOptions {
  title?: string;
  description?: string;
  text?: string;
  icon?: ConfirmIcon;
  confirmText?: string;
  cancelText?: string;
  buttons?: [boolean | string, boolean | string];
  dangerMode?: boolean;
  className?: string;
  errMsg?: string;
  errFn?: VoidFn<Error>;
}

export interface ConfirmDialogRequest {
  options: Required<
    Pick<ConfirmActionOptions, "title" | "description" | "icon" | "dangerMode">
  > &
    Pick<
      ConfirmActionOptions,
      "confirmText" | "cancelText" | "buttons" | "className"
    >;
  resolve: (confirmed: boolean) => void;
}

type ConfirmDialogListener = (request: ConfirmDialogRequest) => void;

let confirmDialogListener: ConfirmDialogListener | null = null;

export const subscribeConfirmDialog = (listener: ConfirmDialogListener) => {
  confirmDialogListener = listener;
  return () => {
    if (confirmDialogListener === listener) {
      confirmDialogListener = null;
    }
  };
};

const openConfirmDialog = (
  options: ConfirmDialogRequest["options"],
): Promise<boolean> => {
  return new Promise<boolean>((resolve, reject) => {
    if (!confirmDialogListener) {
      reject(
        new Error(
          "ConfirmDialog is not mounted. Ensure <ConfirmDialog /> is rendered in Providers.",
        ),
      );
      return;
    }
    confirmDialogListener({ options, resolve });
  });
};

export const confirmAction = async ({
  title = "Are you sure?",
  description,
  icon = "warning",
  text,
  dangerMode = true,
  errMsg,
  errFn,
  ...options
}: ConfirmActionOptions = {}): Promise<boolean> => {
  const resolvedDescription = description ?? text ?? "Proceed with this action";

  try {
    return await openConfirmDialog({
      title,
      description: resolvedDescription,
      icon,
      dangerMode,
      ...options,
    });
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    if (errFn) {
      errFn(err);
    } else {
      const message =
        errMsg ||
        `Error performing action with description - ${resolvedDescription}`;
      console.error(`${message}: ${err}`);
    }
    return false;
  }
};

export const confirmDelete = async (
  title: string = "Are you sure?",
  description: string = "Once deleted, you will not be able to recover this",
): Promise<boolean> => {
  return await confirmAction({
    title,
    description,
    errFn: (error) => console.error("Error deleting item:", error),
  });
};
