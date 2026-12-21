// "use client";

import React from "react";

const CMSForm = () => {
  return <div>CMSForm</div>;
};

export default CMSForm;

// import React from "react";
// import { FieldPath, FieldValues, useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";

// import {
//   useCreateItem,
//   useDeleteItem,
//   useGetItems,
//   useUpdateItem,
// } from "@/hooks";
// import { Button } from "@/components/ui/button";
// import {
//   InputField,
//   SelectField,
//   SelectOption,
// } from "@/components/form/form-fields";
// import { useAuth } from "@/context/auth-context";
// import { successAlert } from "@/utils";
// import { AdminButton } from "@/components/common/admin-button";a
// import { Input } from "@/components/ui/input";
// import { cn } from "cn";
// import { ArrowRight } from "lucide-react";
// import { Section, SiteSections } from "@/types/section";
// import {
//   defaultNews,
//   defaultNewsCategories,
//   defaultSections,
// } from "@/sample-data";
// import { Form } from "@/components/ui/form";
// import FileUploadField from "@/components/form/form-fields/file-upload-field";
// import { imageSchema, optionalString } from "@/utils/form";
// import ImageUploadField from "@/components/form/form-fields/image-upload-field";
// import { FieldSuperProps, renderField, RenderFieldType } from "./render-field";
// import { News, NewsCategory, NewsTag } from "@/types/news";
// import { DefaultItem } from "@/types/default";

// const newsletterSchema = z.object({
//   email: z.string().min(3, "Email is Required"),
//   title: z.string().min(3, "Email is Required"),
//   file: optionalString, // z.string().optional(),
//   images: z.array(imageSchema), // z.string().optional(),
// });

// const newsSchema = z.object({
//   title: z.string().min(3, "Title is required"),
//   image: imageSchema,
//   body: z.string().min(3, "Body is required"),
//   category: z.string().min(3, "Category is required"),
//   tag: z.string().min(3, "Tag is required"),
//   publishedAt: z.string().min(3, "Published At is required"),
// });

// type FormValues = z.infer<typeof newsletterSchema>;

// type FormProps<T> = {
//   onSuccess?: () => void;
//   onError?: () => void;
//   existingData?: T;
//   config?: any;
// };

// type BoolFn<T = any> = (arg?: T) => boolean;
// type SelectOptionFn<T = any> = (arg?: T) => SelectOption[];

// type TableConfig = {
//   allowFiltering?: boolean | BoolFn;
//   allowSorting?: boolean | BoolFn;
//   label?: string;
//   hidden?: boolean | BoolFn;
// };

// type FilterConfig = {
//   options?: SelectOption[] | SelectOptionFn;
// };

// type CMSFormField<S = any> = {
//   key: string;
//   label?: string;
//   fieldType?: RenderFieldType;
//   schema?: z.ZodType<string>;
//   options?: SelectOption[] | SelectOptionFn;
//   relativePath?: string;
//   required?: boolean | BoolFn;
//   hidden?: boolean | BoolFn;
//   order?: number;
//   colSpan?: number; // Size of the field in the grid; either 1 or 2
//   tableConfig?: TableConfig;
//   filterConfig?: FilterConfig;
//   fieldOverrides?: Partial<FieldSuperProps<FieldValues>>; // try FormValues
// };

// type CMSFormConfig<S = any> = {
//   fields: CMSFormField[];
//   relativePath: string;
//   schema: S;
//   showFilter?: boolean | BoolFn;
//   showTable?: boolean | BoolFn;
// };

// const ObjArrToSelectOptions = <T extends Record<string, any>>(
//   items: T[],
//   labelKey: keyof T = "title",
//   valueKey?: keyof T,
// ): SelectOption[] => {
//   return items.map((item) => {
//     return {
//       value: String(item[valueKey || labelKey]),
//       label: String(item[labelKey]),
//     };
//   });
// };

// const baseTableConfig = {
//   allowFiltering: () => true,
//   allowSorting: () => false,
//   hidden: () => false,
// };

// const baseFilterConfig = {};

// const baseFieldConfig: CMSFormField = {
//   key: "title",
//   label: "Title",
//   fieldType: "input",
//   required: () => false,
//   hidden: () => false,
//   order: 0,
//   colSpan: 2,
//   tableConfig: { ...baseTableConfig },
//   filterConfig: { ...baseFilterConfig },
//   fieldOverrides: {},
// };

// const news: CMSFormConfig = {
//   showFilter: true,
//   showTable: true,
//   relativePath: "/news",
//   schema: newsletterSchema,
//   fields: [
//     {
//       ...baseFieldConfig,
//       key: "title",
//       label: "Title",
//       required: true,
//       // schema: optionalString
//     },
//     {
//       ...baseFieldConfig,
//       key: "image",
//       label: "Image",
//       fieldType: "image",
//       required: true,
//       fieldOverrides: {
//         multiple: false,
//         maxLength: 1,
//       },
//     },
//     {
//       ...baseFieldConfig,
//       key: "body",
//       label: "Body",
//       fieldType: "textarea",
//       required: true,
//     },
//     {
//       ...baseFieldConfig,
//       key: "category",
//       label: "Category",
//       fieldType: "select",
//       options: [], // (items: NewsCategory[]) => ObjArrToSelectOptions(items, "title"),
//       relativePath: "/news-category",
//     },
//     {
//       ...baseFieldConfig,
//       key: "tag",
//       label: "Tag",
//       fieldType: "select",
//       options: [], // (items: NewsTag[]) => ObjArrToSelectOptions(items, "title"),
//       relativePath: "/news-tag",
//     },
//     {
//       ...baseFieldConfig,
//       key: "publishedAt",
//       label: "Published At",
//       fieldType: "date",
//     },
//   ],
// };

// const CMSForm = <T extends DefaultItem>({
//   existingData,
//   onSuccess,
// }: FormProps<T>) => {
//   const config = news;
//   const fields = news.fields;

//   const isEdit = !!existingData;

//   // -----

//   // TODO: move this to the component calling CMSForm
//   const { data: items = defaultNews } = useGetItems<News>("/news");
//   // -----
//   const { data: categories = defaultNewsCategories } =
//     useGetItems<NewsCategory>("/news-category");
//   const { data: tags = [] } = useGetItems<NewsTag>("/news-tag");

//   const data = {
//     "/news-category": categories,
//     "/news-tag": tags,
//   };

//   // -----

//   // -----

//   const form = useForm<News>({
//     resolver: zodResolver(config.schema),
//     defaultValues: {},
//   });
//   const { getValues } = form;

//   // -----

//   const { mutateAsync: createAsync } = useCreateItem(
//     config.relativePath,
//     false,
//   );
//   const { mutateAsync: updateAsync } = useUpdateItem(
//     config.relativePath,
//     false,
//     false,
//   );
//   const { mutateAsync: deleteAsync } = useDeleteItem(
//     config.relativePath,
//     false,
//   );

//   // const { mutateAsync: newsletterAsync, isPending } = useCreateItem(
//   //   `/newsletter`,
//   //   false,
//   // );

//   // function handleSubmit(values: FormValues) {
//   //   newsletterAsync(values, {
//   //     onSuccess: () => {
//   //       form.reset();
//   //       onSuccess?.();
//   //     },
//   //   });
//   // }

//   const handleSubmit = (data: FormValues): void => {
//     const isActiveValue = data.IsActive !== false;
//     const popupText = isActiveValue
//       ? "Confirm Submission"
//       : "Confirm saving draft";

//     const saveDataToList = async () => {
//       const payload = processLogisticsEntryForSubmission(
//         data,
//         user,
//         attachments,
//       );

//       await (isEdit ? updateAsync : createAsync)(payload, {
//         onSuccess: () => handleModal?.(),
//         onError: (e) => toast.error("Error saving logistics entry:" + e),
//       })
//         .catch(cle)
//         .finally(() => navigate(`${PrivatePaths.VEHICLE_LOGISTICS}/view`));

//       return payload;
//     };

//     swal({
//       title: "Confirmation",
//       text: popupText,
//       icon: "warning",
//       buttons: ["Cancel", "Proceed"],
//       dangerMode: true,
//     })
//       .then(async (proceed) => proceed && (await saveDataToList()))
//       .catch((e) => cle(e, "Error saving draft"));
//   };

//   const newsForm = (
//     <div className={cn("w-full grid grid-cols-1 gap-4")}>
//       {/* <Input
//           // control={form.control}
//           {...form.register("email")}
//           // label="Email"
//           className="col-span-2 min-h-12 border-0 border-b outline-0 focus:border-0 focus:border-b-primary focus:outline-0 focus:ring-0 active:border-0 active:border-b-primary active:outline-0 active:ring-0 focus-within:border-b-primary"
//           name="email"
//           placeholder="Email"
//           required
//         /> */}
//       {/* <input
//         type="email"
//         {...form.register("email")}
//         name="email"
//         className="p-3 text-sm border-b  border-white/30 ring-0 focus:ring-0 focus:outline-none focus:bg-white/5 focus:border-white transition-all"
//         placeholder={nns.blurb || "Your Email"}
//         required
//       />
//       <InputField
//         control={form.control}
//         name="email"
//         label="Email"
//         // className="col-span-2 min-h-12 border-0 border-b outline-0 focus:border-0 focus:border-b-primary focus:outline-0 focus:ring-0 active:border-0 active:border-b-primary active:outline-0 active:ring-0 focus-within:border-b-primary"
//         required
//       />
//       <SelectField
//         control={form.control}
//         name="title"
//         label="Title"
//         options={[
//           {
//             label: "Title",
//             value: "",
//           },
//         ]}
//         // className="col-span-2 min-h-12 border-0 border-b outline-0 focus:border-0 focus:border-b-primary focus:outline-0 focus:ring-0 active:border-0 active:border-b-primary active:outline-0 active:ring-0 focus-within:border-b-primary"
//         required
//       />
//       <FileUploadField
//         control={form.control}
//         name="file"
//         label="Files"
//         // accept=".pdf,.doc,.docx"
//         // multiple
//       />
//       <ImageUploadField
//         control={form.control}
//         name="images"
//         label="Images"
//         // accept=".pdf,.doc,.docx"
//         // multiple
//       /> */}

//       {news.fields?.map((field) => {
//         // (<FieldRenderer<FormValues> control={form.control} field={field} />)

//         const isRequired =
//           typeof field.required === "function"
//             ? field.required()
//             : field.required;

//         // const evaluateFnOrValue = <F,A,V = any>(fn: F, arg?: A) => (typeof fn === "function" ? fn(arg) : fn as unknown as V);

//         type EvaluateFnOrValue = {
//           <V>(value: V): V;
//           <R, A>(fn: (arg?: A) => R, arg?: A): R;
//         };
//         const evaluateFnOrValue: EvaluateFnOrValue = <R, A>(
//           fn: R | ((arg?: A) => R),
//           arg?: A,
//         ): R =>
//           typeof fn === "function" ? (fn as (arg?: A) => R)(arg) : (fn as R);

//         const fieldProps: FieldSuperProps<FormValues> = {
//           ...field.fieldOverrides,
//           control: form.control,
//           name: field.key as FieldPath<FormValues>,
//           label: field.label,
//           required: isRequired,
//           options: evaluateFnOrValue<SelectOption[], NewsCategory[]>(
//             field.options as SelectOptionFn<NewsCategory[]>,
//             [],
//           ),
//           // options: evaluateFnOrValue<SelectOption[]>([]),
//         };
//         return (
//           <React.Fragment key={field.key}>
//             {renderField(field.fieldType || "input", fieldProps)}
//           </React.Fragment>
//         );
//       })}

//       <AdminButton
//         variant="dark"
//         onClick={() => handleSubmit({ ...getValues(), IsActive: false })}
//       >
//         {"Cancel"}
//       </AdminButton>

//       <AdminButton
//         variant="primary"
//         type="submit"
//         className="w-fit"
//         disabled={isPending}
//         loading={isPending}
//       >
//         {"Submit"}
//       </AdminButton>
//     </div>
//   );

//   return (
//     <Form {...form}>
//       <form
//         onSubmit={form.handleSubmit(handleSubmit)}
//         className="flex flex-col gap-4"
//       >
//         {newsForm}
//       </form>
//     </Form>
//   );
// };

// export default CMSForm;
