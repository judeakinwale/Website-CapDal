"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useIsMutating } from "@tanstack/react-query";
import { z } from "zod";
import { cn } from "cn";

import { optionalString, requiredString } from "@/utils/form";
import { Form } from "@/components/ui/form";
import { InputField, SelectField } from "@/components/form/form-fields";
import { AdminButton } from "@/components/common/admin-button";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { userRole } from "@/types/user";
import ImageUploadField from "@/components/form/form-fields/image-upload-field";
import { useEffect, useState } from "react";

const formSchema = z.object({
  name: requiredString("Name is required"),
  email: z.email("Valid email is required"),
  roles: z.array(z.enum(userRole)).optional(), // requiredString("At least one role is required"),
  password: requiredString("Password is required"),
  confirmPassword: requiredString("ConfirmPassword is required"),
  imageUrl: optionalString,
});

type FormType = z.infer<typeof formSchema>;

type FormProps = {
  relativePath?: string;
  onSuccess?: () => void;
  onError?: () => void;
  disabled?: boolean;
};

const RegisterForm = ({ disabled = false }: FormProps) => {
  const isSubmitting = Boolean(useIsMutating());
  const router = useRouter();

  const { register } = useAuth();

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });
  const { getValues, reset, watch, setError, clearErrors } = form;

  const confirmPassword = watch("confirmPassword");
  const password = watch("password");

  const handleSubmit = (data: FormType): void => {
    register(data);
  };

  useEffect(() => {
    if (!confirmPassword || !password) return;

    if (confirmPassword !== password) {
      setError("confirmPassword", {
        type: "manual",
        message: "Passwords do not match",
      });
    } else {
      clearErrors("confirmPassword");
    }
  }, [confirmPassword, password]);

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
            <InputField
              control={form.control}
              name="confirmPassword"
              label="Confirm Password"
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
                onClick={() => router.back()}
              >
                {"Back"}
              </AdminButton>
              <AdminButton
                variant="primary"
                type="submit"
                className="w-fit"
                disabled={isSubmitting}
                loading={isSubmitting}
              >
                {"Register"}
              </AdminButton>
            </div>
          )}
        </form>
      </Form>
    </div>
  );
};

export default RegisterForm;
