// Uploaded photos can be up to 10 MB, so ask Cloudinary for a smaller copy.
export const compressImage = (url: string) =>
  url.replace(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/,
    "$1f_auto,q_auto,c_limit,w_1600/",
  );
