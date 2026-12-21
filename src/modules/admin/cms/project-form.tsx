"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useIsMutating } from "@tanstack/react-query";
import { z } from "zod";
import { cn } from "cn";

import { useCreateItem, useGetItems, useUpdateItem } from "@/hooks";
import { Project, ProjectCategory } from "@/types/project";
import { defaultProjectCategories } from "@/sample-data";
import {
  imageSchema,
  optionalBoolean,
  optionalDate,
  optionalNumber,
  optionalString,
  requiredString,
} from "@/utils/form";
import { getOptionsFromItems } from "@/utils/data";
import { confirmAction, errorAlert } from "@/utils/alert";
import { logError } from "@/utils/fetch";
import { Form } from "@/components/ui/form";
import {
  CheckboxField,
  DateField,
  InputField,
  SelectField,
} from "@/components/form/form-fields";
import { TextareaField } from "@/components/form/form-fields/textarea-field";
import ImageUploadField from "@/components/form/form-fields/image-upload-field";
import { AdminButton } from "@/components/common/admin-button";

const formSchema = z.object({
  title: requiredString("Title is required"),
  images: z.array(imageSchema).optional(),
  description: optionalString,
  category: optionalString,
  blurb: optionalString,
  location: optionalString,
  isFeatured: optionalBoolean,
  completedAt: optionalDate,
  order: optionalNumber,
  isActive: optionalBoolean,
});

type FormType = z.infer<typeof formSchema>;

type FormProps = {
  relativePath?: string;
  onSuccess?: () => void;
  onError?: () => void;
  existingData?: Project;
  disabled?: boolean;
};

const ProjectForm = ({
  onSuccess,
  onError,
  existingData,
  relativePath = "/project",
  disabled = false,
}: FormProps) => {
  const isSubmitting = Boolean(useIsMutating());
  const isEdit = Boolean(existingData?.id && !disabled);

  const { data: categories = defaultProjectCategories } =
    useGetItems<ProjectCategory>("/project-category");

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
          errorAlert("Error saving project: " + e);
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
      .catch((e) => logError(e, "Error saving project"));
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
            <ImageUploadField
              control={form.control}
              name="images"
              label="Images"
              multiple={true}
              disabled={disabled}
            />
            <SelectField
              control={form.control}
              name="category"
              label="Category"
              options={getOptionsFromItems(categories)}
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="location"
              label="Location"
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="blurb"
              label="Blurb"
              disabled={disabled}
            />
            <TextareaField
              control={form.control}
              name="description"
              label="Description"
              disabled={disabled}
            />
            <DateField
              control={form.control}
              name="completedAt"
              label="Completed At"
              disabled={disabled}
            />
            <CheckboxField
              control={form.control}
              name="isFeatured"
              label="Featured Project"
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="order"
              label="Order"
              type="number"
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

export default ProjectForm;
