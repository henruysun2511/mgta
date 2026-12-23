"use client";
import dynamic from "next/dynamic";
import {
  Controller,
  useForm,
  type DefaultValues,
  type FieldValues,
  type Path,
  type Resolver,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { SelectDropdown } from "@/components/ui/select";
import { ImagePicker } from "./image-picker";
import { PasswordInput } from "./password-input";
import { QuestionFields } from "./question-fields";
const RichEditor = dynamic(() => import("./rich-editor"), {
  ssr: false,
  loading: () => <p>Đang tải trình soạn thảo…</p>,
});
export interface Option {
  value: string;
  label: string;
}
export interface Field {
  name: string;
  label: string;
  kind?:
    | "text"
    | "email"
    | "password"
    | "number"
    | "date"
    | "time"
    | "textarea"
    | "select"
    | "multi"
    | "images"
    | "image"
    | "rich"
    | "questions";
  options?: Option[];
  required?: boolean;
  help?: string;
}
export function EntityForm<T extends FieldValues>({
  schema,
  fields,
  initial,
  onSubmit,
  pending = false,
  submitLabel = "Lưu thông tin",
}: {
  schema: z.ZodType<T, T>;
  fields: Field[];
  initial: DefaultValues<T>;
  onSubmit: (values: T) => Promise<void>;
  pending?: boolean;
  submitLabel?: string;
}) {
  const form = useForm<T>({
    resolver: zodResolver(schema) as Resolver<T>,
    defaultValues: initial,
  });
  return (
    <form
      className="space-y-5"
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
    >
      {fields.map((item) => (
        <div key={item.name} className="space-y-2">
          <Label htmlFor={item.name}>
            {item.label}
            {item.required && (
              <span aria-hidden="true" className="text-destructive">
                {" "}
                *
              </span>
            )}
          </Label>
          <Controller
            control={form.control}
            name={item.name as Path<T>}
            render={({ field, fieldState }) => {
              const shared = {
                id: item.name,
                name: field.name,
                ref: field.ref,
                "aria-required": item.required,
                "aria-invalid": fieldState.invalid,
                "aria-describedby": `${item.name}-error`,
                disabled: pending || form.formState.isSubmitting,
              };
              return (
                <>
                  {item.kind === "select" ? (
                    <SelectDropdown
                      {...shared}
                      value={String(field.value ?? "")}
                      onValueChange={field.onChange}
                      onBlur={field.onBlur}
                      options={[
                        {
                          value: "",
                          label: `Chọn ${item.label.toLowerCase()}`,
                        },
                        ...(item.options ?? []),
                      ]}
                    />
                  ) : item.kind === "multi" ? (
                    <div className="max-h-60 overflow-auto rounded-lg border p-3">
                      {item.options?.map((option) => {
                        const selected: string[] = Array.isArray(field.value)
                          ? field.value
                          : [];
                        return (
                          <label
                            key={option.value}
                            className="flex items-center gap-3 p-2"
                          >
                            <Checkbox
                              checked={selected.includes(option.value)}
                              disabled={shared.disabled}
                              onCheckedChange={(checked) =>
                                field.onChange(
                                  checked
                                    ? [...selected, option.value]
                                    : selected.filter(
                                        (value) => value !== option.value,
                                      ),
                                )
                              }
                            />
                            {option.label}
                          </label>
                        );
                      })}
                    </div>
                  ) : item.kind === "images" || item.kind === "image" ? (
                    <ImagePicker
                      value={
                        item.kind === "image"
                          ? field.value
                            ? [String(field.value)]
                            : []
                          : Array.isArray(field.value)
                            ? field.value
                            : []
                      }
                      onChange={(urls) =>
                        field.onChange(
                          item.kind === "image" ? (urls[0] ?? "") : urls,
                        )
                      }
                      single={item.kind === "image"}
                      disabled={shared.disabled}
                    />
                  ) : item.kind === "rich" ? (
                    <RichEditor
                      value={String(field.value ?? "")}
                      onChange={field.onChange}
                    />
                  ) : item.kind === "questions" ? (
                    <QuestionFields
                      value={Array.isArray(field.value) ? field.value : []}
                      onChange={field.onChange}
                      disabled={shared.disabled}
                    />
                  ) : item.kind === "password" ? (
                    <PasswordInput
                      {...shared}
                      value={String(field.value ?? "")}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      autoComplete="new-password"
                    />
                  ) : item.kind === "textarea" ? (
                    <Textarea
                      {...shared}
                      value={String(field.value ?? "")}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                    />
                  ) : (
                    <Input
                      {...shared}
                      type={item.kind || "text"}
                      value={String(field.value ?? "")}
                      onChange={(event) =>
                        field.onChange(
                          item.kind === "number"
                            ? event.target.value === ""
                              ? ""
                              : Number(event.target.value)
                            : event.target.value,
                        )
                      }
                      onBlur={field.onBlur}
                    />
                  )}
                  {item.help && (
                    <p className="text-xs text-muted-foreground">{item.help}</p>
                  )}
                  {fieldState.error && (
                    <p
                      id={`${item.name}-error`}
                      role="alert"
                      className="text-sm text-destructive"
                    >
                      {fieldState.error.message}
                    </p>
                  )}
                </>
              );
            }}
          />
        </div>
      ))}
      <Button type="submit" loading={pending || form.formState.isSubmitting}>
        {pending || form.formState.isSubmitting ? "Đang lưu…" : submitLabel}
      </Button>
    </form>
  );
}
