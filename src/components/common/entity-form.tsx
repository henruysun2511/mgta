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
import { ImagePicker } from "./image-picker";
import { PasswordInput } from "./password-input";
import type { Question } from "@/types/domain";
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
                    <select
                      {...shared}
                      className="w-full rounded-md border bg-background px-3 py-2"
                      value={String(field.value ?? "")}
                      onChange={field.onChange}
                    >
                      <option value="">Chọn {item.label.toLowerCase()}</option>
                      {item.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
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
      <Button type="submit" disabled={pending || form.formState.isSubmitting}>
        {pending || form.formState.isSubmitting ? "Đang lưu…" : submitLabel}
      </Button>
    </form>
  );
}
function QuestionFields({
  value,
  onChange,
  disabled,
}: {
  value: Question[];
  onChange: (value: Question[]) => void;
  disabled: boolean;
}) {
  return (
    <div className="space-y-2">
      {value.map((question, index) => (
        <div key={index} className="flex items-center gap-2">
          <Input
            type="number"
            aria-label={`Số câu ${index + 1}`}
            value={question.index}
            disabled={disabled}
            onChange={(event) =>
              onChange(
                value.map((item, position) =>
                  position === index
                    ? { ...item, index: Number(event.target.value) }
                    : item,
                ),
              )
            }
            className="w-24"
          />
          <Input
            aria-label={`Đáp án câu ${question.index}`}
            value={question.answer}
            disabled={disabled}
            onChange={(event) =>
              onChange(
                value.map((item, position) =>
                  position === index
                    ? { ...item, answer: event.target.value }
                    : item,
                ),
              )
            }
          />
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={() =>
              onChange(value.filter((_, position) => position !== index))
            }
          >
            Bỏ
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        disabled={disabled}
        onClick={() =>
          onChange([
            ...value,
            {
              index: Math.max(0, ...value.map((item) => item.index)) + 1,
              answer: "",
            },
          ])
        }
      >
        Thêm câu hỏi
      </Button>
    </div>
  );
}
