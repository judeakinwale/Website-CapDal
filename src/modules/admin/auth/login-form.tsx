"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useIsMutating } from "@tanstack/react-query";
import { z } from "zod";
import { cn } from "cn";

import { requiredString } from "@/utils/form";
import { Form } from "@/components/ui/form";
import { InputField } from "@/components/form/form-fields";
import { AdminButton } from "@/components/common/admin-button";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  email: requiredString("Email is required"),
  password: requiredString("Password is required"),
});

type FormType = z.infer<typeof formSchema>;

type FormProps = {
  relativePath?: string;
  onSuccess?: () => void;
  onError?: () => void;
  disabled?: boolean;
};

const LoginForm = ({ disabled = false }: FormProps) => {
  const isSubmitting = Boolean(useIsMutating());
  const router = useRouter();

  const { login } = useAuth();

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });
  // const { getValues, reset } = form;

  const handleSubmit = (data: FormType): void => {
    login(data);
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
              name="email"
              label="Email"
              required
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
          </div>

          {!disabled && (
            <div className="flex items-center justify-end gap-4 py-4">
              {/* <AdminButton
                type="button"
                variant="dark-outline"
                className="w-fit"
                onClick={() => router.back()}
              >
                {"Back"}
              </AdminButton> */}
              <AdminButton
                variant="primary"
                type="submit"
                className="w-fit"
                disabled={isSubmitting}
                loading={isSubmitting}
              >
                {"Login"}
              </AdminButton>
            </div>
          )}
        </form>
      </Form>
    </div>
  );
};

export default LoginForm;
