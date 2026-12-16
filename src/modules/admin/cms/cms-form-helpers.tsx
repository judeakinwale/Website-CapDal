"use client";

import { Control, FieldValues, Path, useFieldArray } from "react-hook-form";
import { InputField, SelectOption } from "@/components/form/form-fields";
import { TextareaField } from "@/components/form/form-fields/textarea-field";
import { AdminButton } from "@/components/common/admin-button";
import { Asterisk, Plus, Trash2 } from "lucide-react";
import { FieldLabel } from "@/components/ui/field";
import { useCallback } from "react";

export function enumToOptions<T extends Record<string, string>>(
  enumObj: T,
): SelectOption[] {
  return Object.entries(enumObj).map(([key, value]) => ({
    label: key
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    value,
  }));
}

type ArraySectionProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
};

export function LinksFieldArray<TFieldValues extends FieldValues>({
  control,
  name,
  label = "Links",
  required = false,
  disabled = false,
}: ArraySectionProps<TFieldValues>) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: name as any,
  });

  const addNew = useCallback(() => {
    append({
      title: "",
      url: "",
      description: "",
      order: undefined,
    } as any);
  }, [append]);

  return (
    <div className="flex flex-col gap-3 rounded-none">
      <div className="flex items-center justify-between">
        {label && (
          <FieldLabel>
            {label}
            {required && (
              <span className="text-destructive">
                <Asterisk className="w-2 h-2" />
              </span>
            )}
          </FieldLabel>
        )}
        {/* <span className="text-sm font-medium">{label}</span> */}
        {!disabled && (
          <AdminButton
            variant="dark-outline"
            className="w-fit"
            onClick={addNew}
          >
            <Plus /> Link
          </AdminButton>
        )}
      </div>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="grid grid-cols-1 gap-3 rounded-none border p-3 bg-muted/20"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Link #{index + 1}
            </span>
            {!disabled && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-destructive hover:opacity-80"
                aria-label="Remove link"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
          <InputField
            control={control}
            name={`${name}.${index}.title` as Path<TFieldValues>}
            label="Title"
            required
            disabled={disabled}
          />
          <InputField
            control={control}
            name={`${name}.${index}.url` as Path<TFieldValues>}
            label="URL"
            required
            disabled={disabled}
          />
          <InputField
            control={control}
            name={`${name}.${index}.description` as Path<TFieldValues>}
            label="Description"
            disabled={disabled}
          />
          <InputField
            control={control}
            name={`${name}.${index}.order` as Path<TFieldValues>}
            label="Order"
            type="number"
            disabled={disabled}
          />
        </div>
      ))}
    </div>
  );
}

export function BulletPointsFieldArray<TFieldValues extends FieldValues>({
  control,
  name,
  label = "Bullet Points",
  required = false,
  disabled = false,
}: ArraySectionProps<TFieldValues>) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: name as any,
  });

  const addNew = useCallback(() => {
    append({
      title: "",
      description: "",
      icon: "",
      order: undefined,
    } as any);
  }, [append]);

  return (
    <div className="flex flex-col gap-3 rounded-none">
      <div className="flex items-center justify-between">
        {label && (
          <FieldLabel>
            {label}
            {required && (
              <span className="text-destructive">
                <Asterisk className="w-2 h-2" />
              </span>
            )}
          </FieldLabel>
        )}
        {/* <span className="text-sm font-medium">{label}</span> */}
        {!disabled && (
          <AdminButton
            type="button"
            variant="dark-outline"
            className="w-fit"
            onClick={addNew}
          >
            <Plus /> Bullet Point
          </AdminButton>
        )}
      </div>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="grid grid-cols-1 gap-3 rounded-none border p-3 bg-muted/20"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Bullet Point #{index + 1}
            </span>
            {!disabled && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-destructive hover:opacity-80"
                aria-label="Remove bullet point"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
          <InputField
            control={control}
            name={`${name}.${index}.title` as Path<TFieldValues>}
            label="Title"
            required
            disabled={disabled}
          />
          <TextareaField
            control={control}
            name={`${name}.${index}.description` as Path<TFieldValues>}
            label="Description"
            disabled={disabled}
          />
          <InputField
            control={control}
            name={`${name}.${index}.icon` as Path<TFieldValues>}
            label="Icon"
            disabled={disabled}
          />
          <InputField
            control={control}
            name={`${name}.${index}.order` as Path<TFieldValues>}
            label="Order"
            type="number"
            disabled={disabled}
          />
        </div>
      ))}
    </div>
  );
}

export function SubLinksFieldArray<TFieldValues extends FieldValues>({
  control,
  name,
  label = "Sub Links",
  required = false,
  disabled = false,
}: ArraySectionProps<TFieldValues>) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: name as any,
  });

  return (
    <div className="flex flex-col gap-3 rounded-none">
      <div className="flex items-center justify-between">
        {label && (
          <FieldLabel>
            {label}
            {required && (
              <span className="text-destructive">
                <Asterisk className="w-2 h-2" />
              </span>
            )}
          </FieldLabel>
        )}
        {/* <span className="text-sm font-medium">{label}</span> */}
        {!disabled && (
          <AdminButton
            type="button"
            variant="dark-outline"
            className="w-fit"
            onClick={() =>
              append({
                title: "",
                href: "",
                description: "",
                order: undefined,
              } as any)
            }
          >
            <Plus /> Sub Link
          </AdminButton>
        )}
      </div>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="grid grid-cols-1 gap-3 rounded-none border p-3 bg-muted/20"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Sub Link #{index + 1}
            </span>
            {!disabled && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-destructive hover:opacity-80"
                aria-label="Remove sub link"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
          <InputField
            control={control}
            name={`${name}.${index}.title` as Path<TFieldValues>}
            label="Title"
            required
            disabled={disabled}
          />
          <InputField
            control={control}
            name={`${name}.${index}.href` as Path<TFieldValues>}
            label="Href"
            disabled={disabled}
          />
          <InputField
            control={control}
            name={`${name}.${index}.description` as Path<TFieldValues>}
            label="Description"
            disabled={disabled}
          />
          <InputField
            control={control}
            name={`${name}.${index}.order` as Path<TFieldValues>}
            label="Order"
            type="number"
            disabled={disabled}
          />
        </div>
      ))}
    </div>
  );
}
