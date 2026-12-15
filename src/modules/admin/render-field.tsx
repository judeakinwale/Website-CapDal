import { FieldValues } from "react-hook-form";
import { BaseFieldProps } from "@/components/form/types/field.type";
import {
  InputFieldProps,
  InputField,
} from "@/components/form/form-fields/input-field";
import {
  SelectField,
  SelectFieldProps,
} from "@/components/form/form-fields/select-field";
import {
  DateField,
  DateFieldProps,
} from "@/components/form/form-fields/date-field";
import {
  TextareaField,
  TextareaFieldProps,
} from "@/components/form/form-fields/textarea-field";
import {
  RadioField,
  RadioFieldProps,
} from "@/components/form/form-fields/radio-field";
import {
  CheckboxField,
  CheckboxFieldProps,
} from "@/components/form/form-fields/checkbox-field";
import {
  UserSelectField,
  UserSelectFieldProps,
} from "@/components/form/form-fields/user-select-field";
import FileUploadField, {
  FileUploadFieldProps,
} from "@/components/form/form-fields/file-upload-field";
import ImageUploadField, {
  ImageUploadFieldProps,
} from "@/components/form/form-fields/image-upload-field";

export type RenderFieldType =
  | "input"
  | "select"
  | "textarea"
  | "radio"
  | "checkbox"
  | "date"
  | "user"
  | "file"
  | "image";

export type FieldSuperProps<TFieldValues extends FieldValues = FieldValues> =
  | InputFieldProps<TFieldValues>
  | SelectFieldProps<TFieldValues>
  | TextareaFieldProps<TFieldValues>
  | RadioFieldProps<TFieldValues>
  | CheckboxFieldProps<TFieldValues>
  | DateFieldProps<TFieldValues>
  | UserSelectFieldProps<TFieldValues>
  | FileUploadFieldProps<TFieldValues>
  | ImageUploadFieldProps<TFieldValues>
  | BaseFieldProps<TFieldValues>;

// using overloads
export type RenderField = {
  <TFieldValues extends FieldValues = FieldValues>(
    type: "input",
    props: InputFieldProps<TFieldValues>,
  ): ReturnType<typeof InputField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: "select",
    props: SelectFieldProps<TFieldValues>,
  ): ReturnType<typeof SelectField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: "textarea",
    props: TextareaFieldProps<TFieldValues>,
  ): ReturnType<typeof TextareaField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: "radio",
    props: RadioFieldProps<TFieldValues>,
  ): ReturnType<typeof RadioField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: "checkbox",
    props: CheckboxFieldProps<TFieldValues>,
  ): ReturnType<typeof CheckboxField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: "date",
    props: DateFieldProps<TFieldValues>,
  ): ReturnType<typeof DateField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: "user",
    props: UserSelectFieldProps<TFieldValues>,
  ): ReturnType<typeof UserSelectField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: "file",
    props: FileUploadFieldProps<TFieldValues>,
  ): ReturnType<typeof FileUploadField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: "image",
    props: ImageUploadFieldProps<TFieldValues>,
  ): ReturnType<typeof ImageUploadField>;
  <TFieldValues extends FieldValues = FieldValues>(
    type: RenderFieldType,
    props: BaseFieldProps<TFieldValues> & Record<string, any>,
  ): React.ReactNode;
};

export const renderField: RenderField = (
  type: RenderFieldType,
  props: any, // FieldSuperProps,
): any => {
  switch (type) {
    case "input":
      return <InputField {...props} />;
    case "select":
      return <SelectField {...props} />;
    case "textarea":
      return <TextareaField {...props} />;
    case "radio":
      return <RadioField {...props} />;
    case "checkbox":
      return <CheckboxField {...props} />;
    case "date":
      return <DateField {...props} />;
    case "user":
      return <UserSelectField {...props} />;
    case "file":
      return <FileUploadField {...props} />;
    case "image":
      return <ImageUploadField {...props} />;
    default:
      return null;
  }
};
