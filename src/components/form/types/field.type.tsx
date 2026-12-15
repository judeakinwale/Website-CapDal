import {
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export interface BaseFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  description?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}
