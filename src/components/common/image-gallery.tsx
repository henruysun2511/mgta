"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { compressImage } from "@/lib/image-url";
export function ImageGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  if (!images.length) return null;
  return (
    <div className="space-y-3">
      <button
        className="w-full overflow-hidden rounded-xl border"
        onClick={() => setOpen(true)}
        aria-label="Phóng to ảnh"
      >
        <img
          src={compressImage(images[selected])}
          alt={`${title} · ảnh ${selected + 1}`}
          className="max-h-[600px] w-full object-contain"
        />
      </button>
      <div className="flex items-center justify-center gap-3">
        <Button
          variant="outline"
          disabled={images.length < 2}
          onClick={() =>
            setSelected((index) => (index + images.length - 1) % images.length)
          }
        >
          Ảnh trước
        </Button>
        <span>
          {selected + 1}/{images.length}
        </span>
        <Button
          variant="outline"
          disabled={images.length < 2}
          onClick={() => setSelected((index) => (index + 1) % images.length)}
        >
          Ảnh sau
        </Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[95dvh] overflow-auto sm:max-w-5xl">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              Ảnh {selected + 1}/{images.length}
            </DialogDescription>
          </DialogHeader>
          <img
            src={compressImage(images[selected])}
            alt={title}
            className="w-full object-contain"
          />
          <div className="flex justify-center gap-3">
            <Button
              variant="outline"
              onClick={() =>
                setSelected(
                  (index) => (index + images.length - 1) % images.length,
                )
              }
            >
              Trước
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                setSelected((index) => (index + 1) % images.length)
              }
            >
              Sau
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
