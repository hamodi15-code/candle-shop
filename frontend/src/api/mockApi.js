import { PRODUCTS, CATEGORIES } from "../data/mock";

// Simulated async API (replace later with real HTTP calls)
export async function listCategories() {
  return Promise.resolve(CATEGORIES);
}

export async function listProducts({
  q = "",
  categoryId = null,
  sort = "title-asc",
} = {}) {
  let data = [...PRODUCTS];
  // Filter
  if (categoryId) data = data.filter((p) => p.categoryId === categoryId);
  if (q) {
    const s = q.toLowerCase();
    data = data.filter(
      (p) =>
        p.title.toLowerCase().includes(s) ||
        p.description.toLowerCase().includes(s)
    );
  }
  // Sort
  if (sort === "price-asc") data.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") data.sort((a, b) => b.price - a.price);
  else data.sort((a, b) => a.title.localeCompare(b.title));
  return Promise.resolve(data);
}

export async function getProductBySlug(slug) {
  const p = PRODUCTS.find((p) => p.slug === slug);
  if (!p) throw new Error("Product not found");
  return Promise.resolve(p);
}
