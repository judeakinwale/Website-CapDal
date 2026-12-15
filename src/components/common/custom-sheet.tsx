import React from "react";

import Button from "@/components/common/Button";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import { AdminButton } from "./admin-button";
import { cn } from "cn";

interface CustomSheetProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  content: React.ReactNode;
  trigger?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
}

const CustomSheet = ({
  open,
  onOpenChange,
  content,
  trigger,
  title,
  description,
  footer,
}: CustomSheetProps) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {trigger && (
        <SheetTrigger
        // asChild
        >
          {trigger}
        </SheetTrigger>
      )}
      <SheetContent className="w-1/3 min-w-2xl overflow-y-auto">
        <div className="h-full flex flex-col justify-between">
          <SheetHeader
            className={cn("px-4", title && "border-b border-secondary-alt/10")}
          >
            <SheetTitle className="flex items-center justify-betwee">
              {title}
            </SheetTitle>
            <SheetDescription>{description}</SheetDescription>
          </SheetHeader>

          <div
            className="flex-1 overflow-y-auto"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            {content}
          </div>

          {footer && (
            <SheetFooter>
              {/* <SheetClose className="w-fit cursor-pointer">
                <div className="w-fit p-2 text-secondary-alt">Close</div>
              </SheetClose> */}
              {footer}
            </SheetFooter>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CustomSheet;
