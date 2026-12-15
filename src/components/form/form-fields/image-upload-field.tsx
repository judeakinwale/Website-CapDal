"use client";

import * as React from "react";
import { format } from "date-fns";
import { Asterisk, CalendarIcon, ClockIcon } from "lucide-react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { BaseFieldProps } from "../types/field.type";
import { FileMetadata, FileWithPreview } from "@/hooks/use-file-upload";
import { DefaultImage } from "@/types/default";
import { ImageUploadWithGallery } from "@/components/ui/image-upload-with-gallery";
import { ImagesToFileMetadataArr, uploadFilesAndUpdate } from "@/utils/file";

export type ImageUploadFieldProps<TFieldValues extends FieldValues> =
  BaseFieldProps<TFieldValues> & {
    // control: Control<TFieldValues>;
    // name: FieldPath<TFieldValues>;
    // label?: string;
    // description?: string;
    // placeholder?: string;
    // // mode?: string;
    // required?: boolean;
    // disabled?: boolean;
    // className?: string;
    accept?: string;
    multiple?: boolean;
  };

function ImageUploadField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  description,
  placeholder,
  required,
  disabled,
  className,
  accept,
  multiple,
}: ImageUploadFieldProps<TFieldValues>) {
  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => {
          // if (typeof field.value === "string") {
          //   const fileBlob = fetch(field.value).then((res) => res.blob());
          // }
          const files = Array.isArray(field.value)
            ? ImagesToFileMetadataArr(field.value)
            : field.value || undefined;
          // console.log(`[image-upload-field - ImageUploadField] - files`);
          // console.log({ files, value: field.value });

          function handleFileChange(files: FileWithPreview[]) {
            // const items = FileWithPreviewArrToImages(files);
            // console.log({ fileItems: items });
            // field.onChange(multiple ? items : items[0].url);
            uploadFilesAndUpdate(files, field.onChange, multiple);
          }

          return (
            <Field
              data-invalid={fieldState.error ? true : undefined}
              data-disabled={disabled ? true : undefined}
              className={className}
            >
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
              <ImageUploadWithGallery
                accept={accept}
                multiple={multiple}
                // className={className}
                initialFiles={files}
                onFilesChange={handleFileChange}
                disabled={disabled}
              />
              {description && (
                <FieldDescription>{description}</FieldDescription>
              )}
              <FieldError errors={[fieldState.error]} />
            </Field>
          );
        }}
      />
    </>
  );
}

export default ImageUploadField;
