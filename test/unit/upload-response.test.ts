import { expect, it } from "vitest";
import { uploadedUrls } from "@/features/uploads/services/upload-response";
it("supports the actual single-image string response and the multiple-image object", () => {
  expect(uploadedUrls("https://example.test/avatar.png")).toEqual([
    "https://example.test/avatar.png",
  ]);
  expect(uploadedUrls({ urls: ["one.png", "two.png"] })).toEqual([
    "one.png",
    "two.png",
  ]);
  expect(uploadedUrls({ url: "video.mp4" })).toEqual(["video.mp4"]);
  expect(uploadedUrls("")).toEqual([]);
});
