import { describe, expect, it } from "vitest";
import { compressImage } from "@/lib/image-url";
describe("exam and blog image addresses", () => {
  it("asks Cloudinary for a compressed copy", () => {
    expect(
      compressImage(
        "https://res.cloudinary.com/demo/image/upload/v1767000000/paper.jpg",
      ),
    ).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_1600/v1767000000/paper.jpg",
    );
  });
  it("leaves images from other places unchanged", () => {
    for (const url of [
      "/assets/images/gv.webp",
      "https://example.test/image/upload/paper.jpg",
    ])
      expect(compressImage(url)).toBe(url);
  });
});
