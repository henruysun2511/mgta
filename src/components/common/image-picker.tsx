"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import uploadService from "@/features/uploads/services/upload.service";
import { uploadedUrls } from "@/features/uploads/services/upload-response";
import { errorMessage } from "@/lib/api-error";
export function ImagePicker({
  value,
  onChange,
  single = false,
  disabled,
}: {
  value: string[];
  onChange: (value: string[]) => void;
  single?: boolean;
  disabled?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  async function upload(files: File[]) {
    setUploading(true);
    try {
      const response = single
        ? await uploadService.uploadSingle(files[0])
        : await uploadService.uploadMultiple(files);
      const data = response.data.data;
      const urls = uploadedUrls(data);
      if (!urls.length) throw new Error("Máy chủ chưa trả đường dẫn ảnh");
      onChange(single ? urls.slice(0, 1) : [...value, ...urls]);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setUploading(false);
      if (input.current) input.current.value = "";
    }
  }
  return (
    <div className="space-y-3">
      <input
        ref={input}
        type="file"
        className="sr-only"
        accept="image/*"
        multiple={!single}
        disabled={disabled || uploading}
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          if (files.length) void upload(files);
        }}
      />
      <Button
        type="button"
        variant="outline"
        disabled={disabled || uploading}
        loading={uploading}
        onClick={() => input.current?.click()}
      >
        <Upload className="size-4" />
        {uploading ? "Đang tải ảnh…" : "Chọn ảnh"}
      </Button>
      <div className="flex flex-wrap gap-3">
        {value.map((url, index) => (
          <div key={`${url}-${index}`} className="w-32 rounded-lg border p-2">
            <a href={url} target="_blank" rel="noreferrer">
              <img
                src={url}
                alt={`Ảnh ${index + 1}`}
                className="h-24 w-full object-cover"
              />
            </a>
            <div className="mt-2 flex justify-between">
              {!single && (
                <>
                  <Button
                    size="icon"
                    variant="ghost"
                    type="button"
                    aria-label="Đưa ảnh lên trước"
                    disabled={index === 0 || uploading}
                    onClick={() => {
                      const next = [...value];
                      [next[index - 1], next[index]] = [
                        next[index],
                        next[index - 1],
                      ];
                      onChange(next);
                    }}
                  >
                    <ArrowLeft className="size-3" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    type="button"
                    aria-label="Đưa ảnh ra sau"
                    disabled={index === value.length - 1 || uploading}
                    onClick={() => {
                      const next = [...value];
                      [next[index + 1], next[index]] = [
                        next[index],
                        next[index + 1],
                      ];
                      onChange(next);
                    }}
                  >
                    <ArrowRight className="size-3" />
                  </Button>
                </>
              )}
              <Button
                type="button"
                size="icon"
                variant="ghost"
                aria-label="Bỏ ảnh"
                disabled={uploading}
                onClick={() =>
                  onChange(value.filter((_, item) => item !== index))
                }
              >
                <Trash2 className="size-3" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
