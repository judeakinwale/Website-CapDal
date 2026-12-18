"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  CircleCheckIcon,
  InfoIcon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import {
  type ConfirmDialogRequest,
  type ConfirmIcon,
  subscribeConfirmDialog,
} from "@/utils/alert";

const ICON_CONFIG: Record<
  ConfirmIcon,
  {
    Icon: React.ComponentType<{ className?: string }>;
    mediaClassName: string;
  }
> = {
  warning: {
    Icon: TriangleAlertIcon,
    mediaClassName: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  error: {
    Icon: OctagonXIcon,
    mediaClassName: "bg-destructive/10 text-destructive",
  },
  success: {
    Icon: CircleCheckIcon,
    mediaClassName: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  info: {
    Icon: InfoIcon,
    mediaClassName: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
};

export const ConfirmDialog: React.FC = () => {
  const [current, setCurrent] = useState<ConfirmDialogRequest | null>(null);
  const queueRef = useRef<ConfirmDialogRequest[]>([]);
  const currentRef = useRef<ConfirmDialogRequest | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const showNext = useCallback(() => {
    const next = queueRef.current.shift() ?? null;
    currentRef.current = next;
    setCurrent(next);
  }, []);

  const settle = useCallback(
    (confirmed: boolean) => {
      const active = currentRef.current;
      if (!active) return;

      currentRef.current = null;
      setCurrent(null);
      active.resolve(confirmed);

      if (queueRef.current.length > 0) {
        setTimeout(showNext, 0);
      }
    },
    [showNext],
  );

  useEffect(() => {
    const queue = queueRef.current;
    const unsubscribe = subscribeConfirmDialog((request) => {
      if (!currentRef.current) {
        currentRef.current = request;
        setCurrent(request);
      } else {
        queue.push(request);
      }
    });

    return () => {
      unsubscribe();
      if (currentRef.current) {
        currentRef.current.resolve(false);
        currentRef.current = null;
      }
      while (queue.length > 0) {
        queue.shift()?.resolve(false);
      }
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (!modalRef.current?.contains(e.target as Node)) {
        settle(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const options = current?.options;
  const iconConfig = ICON_CONFIG[options?.icon ?? "warning"];
  const IconComponent = iconConfig.Icon;

  const cancelButtonConfig = options?.buttons?.[0];
  const confirmButtonConfig = options?.buttons?.[1];

  const showCancel = cancelButtonConfig !== false;
  const cancelLabel =
    options?.cancelText ??
    (typeof cancelButtonConfig === "string" ? cancelButtonConfig : "Cancel");
  const confirmLabel =
    options?.confirmText ??
    (typeof confirmButtonConfig === "string" ? confirmButtonConfig : "Confirm");

  return (
    <AlertDialog
      open={Boolean(current)}
      onOpenChange={(open) => {
        if (!open) {
          settle(false);
        }
      }}
    >
      <AlertDialogContent ref={modalRef} className={options?.className}>
        <AlertDialogHeader className="flex! flex-col items-center justify-center gap-2 ">
          <AlertDialogMedia
            className={cn("w-fit p-2", iconConfig.mediaClassName)}
          >
            <IconComponent />
          </AlertDialogMedia>
          <AlertDialogTitle>{options?.title}</AlertDialogTitle>
          {options?.description && (
            <AlertDialogDescription>
              {options.description}
            </AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          {showCancel && (
            <AlertDialogCancel onClick={() => settle(false)}>
              {cancelLabel}
            </AlertDialogCancel>
          )}
          <AlertDialogAction
            variant={options?.dangerMode ? "destructive" : "default"}
            onClick={() => settle(true)}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
