"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useIsMutating } from "@tanstack/react-query";
import { z } from "zod";
import { cn } from "cn";

import { useCreateItem, useUpdateItem } from "@/hooks";
import { User, userRole } from "@/types/user";
import { optionalBoolean, optionalString, requiredString } from "@/utils/form";
import { confirmAction, errorAlert } from "@/utils/alert";
import { logError } from "@/utils/fetch";
import { Form } from "@/components/ui/form";
import { InputField, SelectField } from "@/components/form/form-fields";
import ImageUploadField from "@/components/form/form-fields/image-upload-field";
import { AdminButton } from "@/components/common/admin-button";

const formSchema = z.object({
  name: requiredString("Name is required"),
  email: z.email("Valid email is required"),
  roles: z.array(optionalString).optional(), // requiredString("At least one role is required"),
  password: optionalString,
  imageUrl: optionalString,
  isActive: optionalBoolean,
});

type FormType = z.infer<typeof formSchema>;

type FormProps = {
  relativePath?: string;
  onSuccess?: () => void;
  onError?: () => void;
  existingData?: User;
  disabled?: boolean;
};

const UserForm = ({
  onSuccess,
  onError,
  existingData,
  relativePath = "/user",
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
        roles: existingData.roles,
        password: "",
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

    const payload = {
      ...data,
      roles: (Array.isArray(data.roles) ? data.roles : [data.roles]).filter(
        Boolean,
      ),
    };

    console.log({ data, payload });

    const saveDataToDB = async () => {
      const res = await (isEdit ? updateAsync : createAsync)(payload, {
        onSuccess: () => {
          onSuccess?.();
        },
        onError: (e) => {
          onError?.();
          errorAlert("Error saving user: " + e);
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
      .catch((e) => logError(e, "Error saving user"));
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
              name="name"
              label="Name"
              required
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="email"
              label="Email"
              type="email"
              required
              disabled={disabled}
            />
            <SelectField
              control={form.control}
              name="roles"
              label="Roles"
              options={Object.keys(userRole).map((key) => ({
                value: key,
                label: key,
              }))}
              multiple
              disabled={disabled}
            />
            <InputField
              control={form.control}
              name="password"
              label="Password"
              type="password"
              required
              disabled={disabled}
            />
            <ImageUploadField
              control={form.control}
              name="imageUrl"
              label="Profile Image"
              multiple={false}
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

export default UserForm;
