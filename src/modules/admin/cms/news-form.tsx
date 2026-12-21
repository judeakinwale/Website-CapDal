import {
  useCreateItem,
  useDeleteItem,
  useGetItems,
  useUpdateItem,
} from "@/hooks";
import { News, NewsCategory, NewsTag } from "@/types/news";
import {
  imageSchema,
  optionalBoolean,
  optionalDate,
  optionalString,
  requiredString,
} from "@/utils/form";
import { useIsMutating } from "@tanstack/react-query";
import { z } from "zod";
// -----
import { FieldPath, FieldValues, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  DateField,
  InputField,
  SelectField,
  SelectOption,
} from "@/components/form/form-fields";
import { AdminButton } from "@/components/common/admin-button";
import { cn } from "cn";
import { Form } from "@/components/ui/form";
import FileUploadField from "@/components/form/form-fields/file-upload-field";
import ImageUploadField from "@/components/form/form-fields/image-upload-field";
import { confirmAction, errorAlert } from "@/utils/alert";
import { logError } from "@/utils/fetch";
import { getOptionsFromItems } from "@/utils/data";
import { defaultNewsCategories } from "@/sample-data";
import { TextareaField } from "@/components/form/form-fields/textarea-field";
import { useEffect } from "react";

// * ensure this matches the data type / interface
const formSchema = z.object({
  title: requiredString("Title is required"),
  image: optionalString, // imageSchema,
  body: requiredString("Body is required"),
  category: optionalString, // ("Category is required"),
  tag: optionalString, // ("Tag is required"),
  publishedAt: optionalDate, // optionalString, // requiredString("Published At is required"),
  isActive: optionalBoolean,
});

type FormType = z.infer<typeof formSchema>; // News;

type FormProps = {
  relativePath: string;
  onSuccess?: () => void;
  onError?: () => void;
  existingData?: News;
  disabled?: boolean;
};

const NewsForm = ({
  onSuccess,
  onError,
  existingData,
  relativePath = "/news",
  disabled = false,
}: FormProps) => {
  const isSubmitting = Boolean(useIsMutating());
  const isEdit = Boolean(existingData?.id && !disabled);

  // -----
  const { data: categories = defaultNewsCategories } =
    useGetItems<NewsCategory>("/news-category");
  const { data: tags = [] } = useGetItems<NewsTag>("/news-tag");
  // -----
  const { mutateAsync: createAsync } = useCreateItem(relativePath, false);
  const { mutateAsync: updateAsync } = useUpdateItem(
    relativePath,
    undefined,
    false,
  );
  // -----

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });
  const { getValues, setValues } = form;

  useEffect(() => {
    setValues(existingData as FormType);
  }, [existingData]);

  // -----

  const handleSubmit = (data: FormType): void => {
    const isActiveValue = data.isActive !== false;
    const popupText = isActiveValue
      ? "Confirm Submission"
      : "Confirm saving draft";

    console.log({ data });

    const saveDataToDB = async () => {
      const updatedData = { ...data, id: existingData?.id };
      const res = await (isEdit ? updateAsync : createAsync)(updatedData, {
        onSuccess: () => {
          onSuccess?.();
        },
        onError: (e) => {
          onError?.();
          errorAlert("Error saving logistics entry:" + e);
        },
      })
        .catch(logError)
        .finally(() => {});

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
      .catch((e) => logError(e, "Error saving draft"));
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
              name="image"
              label="Image"
              multiple={false}
              disabled={disabled}
            />
            <TextareaField
              control={form.control}
              name="body"
              label="Body"
              required
              disabled={disabled}
            />
            <SelectField
              control={form.control}
              name="category"
              label="Category"
              options={getOptionsFromItems(categories)}
              disabled={disabled}
            />
            <SelectField
              control={form.control}
              name="tag"
              label="Tag"
              options={getOptionsFromItems(tags)}
              disabled={disabled}
            />
            <DateField
              control={form.control}
              name="publishedAt"
              label="Publish At"
              mode="datetime"
              disabled={disabled}
            />
          </div>

          {!disabled && (
            <div className="flex items-center justify-between gap-4 py-4">
              <AdminButton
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

export default NewsForm;
