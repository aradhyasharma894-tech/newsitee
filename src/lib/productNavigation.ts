export const productSlug = (value: string) => value
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

export const openProductPage = (category: string, model: string) => {
  const slug = productSlug(model);
  window.location.assign(`/product/${category}/${slug}?name=${encodeURIComponent(model)}`);
};
