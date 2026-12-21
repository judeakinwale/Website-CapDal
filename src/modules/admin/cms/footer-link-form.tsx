"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useIsMutating } from "@tanstack/react-query";
import { z } from "zod";
import { cn } from "cn";

import { useCreateItem, useUpdateItem } from "@/hooks";
import { FooterLink, FooterLinkContentDisplay } from "@/types/links";
import {
  optionalBoolean,
  optionalEnum,
  optionalNumber,
  optionalString,
  requiredString,
} from "@/utils/form";
import { confirmAction, errorAlert } from "@/utils/alert";
import { logError } from "@/utils/fetch";
import { Form } from "@/components/ui/form";
import { InputField, SelectField } from "@/components/form/form-fields";
import { TextareaField } from "@/components/form/form-fields/textarea-field";
import { AdminButton } from "@/components/common/admin-button";
import { enumToOptions, SubLinksFieldArray } from "./cms-form-helpers";

const subLinkSchema = z.object({
  title: requiredString("Title is required"),
  href: optionalString,
  description: optionalString,
  order: optionalNumber,
});

const formSchema = z.object({
  title: requiredString("Title is required"),
  href: optionalString,
  description: optionalString,
  order: optionalNumber,
  contentDisplay: optionalEnum(FooterLinkContentDisplay),
  subLinks: z.array(subLinkSchema).optional(),
  isActive: optionalBoolean,
});

type FormType = z.infer<typeof formSchema>;

type FormProps = {
  relativePath?: string;
  onSuccess?: () => void;
  onError?: () => void;
  existingData?: FooterLink;
  disabled?: boolean;
};

const contentDisplayOptions = enumToOptions(FooterLinkContentDisplay);

const FooterLinkForm = ({
  onSuccess,
  onError,
  existingData,
  relativePath = "/footer-link",
  disabled = false,
}: FormProps) => {
  const isSubmitting = Boolean(useIsMutating());
  const isEdit = Boolean(existingData?.id && !disabled);

  const { mutateAsync: createAsync } = useCreateItem(relativePath, false);
  const { mutateAsync: updateAsync } = useUpdateItem(
    relativePath,
    undefined,
    false,
  );

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });
  const { getValues, reset } = form;

  useEffect(() => {
    if (existingData) {
      reset({
        ...existingData,
        href:
          typeof existingData.href === "string"
            ? existingData.href
            : existingData.href?.href || "",
      } as FormType);
    } else {
      reset({} as FormType);
    }
  }, [existingData, reset]);

  const handleSubmit = (data: FormType): void => {
    const isActiveValue = data.isActive !== false;
    const popupText = isActiveValue
      ? "Confirm Submission"
      : "Confirm saving draft";

    const saveDataToDB = async () => {
      const updatedData = { ...data, id: existingData?.id };
      const res = await (isEdit ? updateAsync : createAsync)(updatedData, {
        onSuccess: () => {
          onSuccess?.();
        },
        onError: (e) => {
          onError?.();
          errorAlert("Error saving footerigation link: " + e);
        },
      }).catch(logError);

      return res;
    };

    confirmAction({
      title: "Confirmation",
      text: popupText,
      icon: "warning",
      buttons: ["Cancel", "Proceed"],
      dangerMode: true,
    })
      .then(async (proceed) => proceed && (await saveDataToDB()))
      .catch((e) => logError(e, "Error saving footerigation link"));
  };

  return (
    <div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-8 p-4"
        >
          <div className={cn("w-full grid grid-cols-1 gap-4")}>
            <InputField
              control={form.control}
              name="title"
              label="Title"
              required
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="href"
              label="Href"
              disabled={disabled}
            />
            <TextareaField
              control={form.control}
              name="description"
              label="Description"
              disabled={disabled}
            />
            <SelectField
              control={form.control}
              name="contentDisplay"
              label="Content Display"
              options={contentDisplayOptions}
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="order"
              label="Order"
              type="number"
              disabled={disabled}
            />
            <SubLinksFieldArray
              control={form.control}
              name="subLinks"
              disabled={disabled}
            />
          </div>

          {!disabled && (
            <div className="flex items-center justify-between gap-4 py-4">
              <AdminButton
                type="button"
                variant="dark-outline"
                className="w-fit"
                onClick={() =>
                  handleSubmit({ ...getValues(), isActive: false })
                }
              >
                {"Save Draft"}
              </AdminButton>
              <AdminButton
                variant="primary"
                type="submit"
                className="w-fit"
                disabled={isSubmitting}
                loading={isSubmitting}
              >
                {"Submit"}
              </AdminButton>
            </div>
          )}
        </form>
      </Form>
    </div>
  );
};

export default FooterLinkForm;
