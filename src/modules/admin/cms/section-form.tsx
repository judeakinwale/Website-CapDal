"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useIsMutating } from "@tanstack/react-query";
import { z } from "zod";
import { cn } from "cn";

import { useCreateItem, useUpdateItem } from "@/hooks";
import { Section, SiteSections } from "@/types/section";
import {
  bulletPointSchema,
  imageSchema,
  linkSchema,
  optionalBoolean,
  optionalNumber,
  optionalString,
  requiredEnum,
  requiredString,
} from "@/utils/form";
import { confirmAction, errorAlert } from "@/utils/alert";
import { logError } from "@/utils/fetch";
import { Form } from "@/components/ui/form";
import { InputField, SelectField } from "@/components/form/form-fields";
import { TextareaField } from "@/components/form/form-fields/textarea-field";
import ImageUploadField from "@/components/form/form-fields/image-upload-field";
import { AdminButton } from "@/components/common/admin-button";
import {
  BulletPointsFieldArray,
  enumToOptions,
  LinksFieldArray,
} from "./cms-form-helpers";

const sectionLinkSchema = linkSchema.extend({
  title: requiredString("Title is required"),
});

const formSchema = z.object({
  title: requiredString("Title is required"),
  section: requiredEnum(SiteSections, "Section is required"),
  subTitle: optionalString,
  content: optionalString,
  blurb: optionalString,
  images: z.array(imageSchema).optional(),
  links: z.array(sectionLinkSchema).optional(),
  bulletPoints: z.array(bulletPointSchema).optional(),
  order: optionalNumber,
  isActive: optionalBoolean,
});

type FormType = z.infer<typeof formSchema>;

type FormProps = {
  relativePath?: string;
  onSuccess?: () => void;
  onError?: () => void;
  existingData?: Section;
  disabled?: boolean;
};

const siteSectionOptions = enumToOptions(SiteSections);

const SectionForm = ({
  onSuccess,
  onError,
  existingData,
  relativePath = "/section",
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
    reset((existingData ?? {}) as FormType);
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
          errorAlert("Error saving section: " + e);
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
      .catch((e) => logError(e, "Error saving section"));
  };

  return (
    <div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-8 p-4"
        >
          <div className={cn("w-full grid grid-cols-1 gap-4")}>
            <SelectField
              control={form.control}
              name="section"
              label="Section"
              options={siteSectionOptions}
              required
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="title"
              label="Title"
              required
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="subTitle"
              label="Sub Title"
              disabled={disabled}
            />
            <TextareaField
              control={form.control}
              name="content"
              label="Content"
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="blurb"
              label="Blurb"
              disabled={disabled}
            />
            <ImageUploadField
              control={form.control}
              name="images"
              label="Images"
              multiple={true}
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="order"
              label="Order"
              type="number"
              disabled={disabled}
            />
            <LinksFieldArray
              control={form.control}
              name="links"
              disabled={disabled}
            />
            <BulletPointsFieldArray
              control={form.control}
              name="bulletPoints"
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

export default SectionForm;
