"use client";

import { cn } from "@/lib/utils";
import { LoaderCircle } from "lucide-react";
import React from "react";

type DashboardCardProps = {
  title: string;
  value: string;
  icon?: React.ReactNode;
  onclick?: () => void;
  isActive?: boolean;
  loading?: boolean;
};

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  icon,
  onclick,
  isActive = false,
  loading = false,
}) => {
  return (
    <div
      className={cn(
        "group w-full flex flex-col justify-center gap-4 p-4 border rounded-none shadow-sm",
        "hover:shadow-md hover:-translate-y-0.5 transition-all duration-300",
        "min-w-[25%] min-h-20 ",
        isActive && "border-primary bg-primary/10",
      )}
      onClick={onclick}
    >
      <div className="flex items-center gap-4 ">
        {/* {icon && <div className="">{icon}</div>}
        <h3 className="text-lg font-semibold">{title}</h3> */}
        {icon && (
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground",
              isActive && "bg-primary text-primary-foreground",
            )}
          >
            {icon}
          </div>
        )}
        <h3
          className={cn(
            "text-sm font-semibold uppercase tracking-wide text-secondary-alt transition-colors duration-200 group-hover:text-primary",
            isActive && "text-primary",
          )}
        >
          {title}
        </h3>
      </div>

      {/* Footer: metric value + expanding accent bar */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-1 border-t border-secondary-alt/10">
        <p className="text-3xl font-bold tracking-tight tabular-nums text-secondary-alt">
          {loading ? <LoaderCircle className="animate-spin" /> : value}
        </p>
        <span
          aria-hidden="true"
          className={cn(
            "mb-1.5 h-1 w-8 rounded-full bg-secondary-alt/25 transition-all duration-300 group-hover:w-12 group-hover:bg-primary",
            isActive && "w-12 bg-primary",
          )}
        />
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "group relative w-full min-w-[25%] min-h-28 overflow-hidden flex flex-col justify-between gap-4 p-5 rounded-xl border border-secondary-alt/15 bg-card shadow-sm transition-all duration-300 cursor-pointer hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5",
        isActive &&
          "border-primary bg-primary/5 ring-1 ring-primary/20 shadow-md",
      )}
      onClick={onclick}
    >
      {/* Top gradient accent bar */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/70 to-secondary-alt opacity-70 transition-opacity duration-300 group-hover:opacity-100",
          isActive && "opacity-100",
        )}
      />

      {/* Decorative corner accents */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/5 transition-all duration-300 group-hover:scale-125 group-hover:bg-primary/10",
          isActive && "scale-125 bg-primary/10",
        )}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 right-6 h-14 w-14 rounded-full bg-secondary-alt/5 transition-transform duration-300 group-hover:scale-110"
      />

      {/* Header: icon badge + title */}
      <div className="relative z-10 flex items-center gap-3.5">
        {icon && (
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground",
              isActive && "bg-primary text-primary-foreground",
            )}
          >
            {icon}
          </div>
        )}
        <h3
          className={cn(
            "text-sm font-semibold uppercase tracking-wide text-secondary-alt transition-colors duration-200 group-hover:text-primary",
            isActive && "text-primary",
          )}
        >
          {title}
        </h3>
      </div>

      {/* Footer: metric value + expanding accent bar */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-1 border-t border-secondary-alt/10">
        <p className="text-3xl font-bold tracking-tight tabular-nums text-secondary-alt">
          {value}
        </p>
        <span
          aria-hidden="true"
          className={cn(
            "mb-1.5 h-1 w-8 rounded-full bg-secondary-alt/25 transition-all duration-300 group-hover:w-12 group-hover:bg-primary",
            isActive && "w-12 bg-primary",
          )}
        />
      </div>
    </div>
  );
};

export default DashboardCard;
