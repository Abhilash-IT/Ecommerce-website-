// src/services/api.js
import { customProducts } from "../data/customProducts.js";

// ✅ Fetch product by ID (local first, then API)
export const fetchProductById = async (id) => {
  // Check custom/local products
  const local = customProducts.find((p) => p.id == id);
  if (local) return local;

  // Fetch from dummyjson
  try {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.error("API error:", error);
    return null;
  }
};

// ✅ Fetch products for Home & Shop (mix local + dummy)
export const fetchProducts = async () => {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=10");
    const data = await response.json();

    // Combine local and API products
    return [...customProducts, ...data.products];
  } catch (error) {
    console.error("API error:", error);
    return customProducts; // fallback to local only
  }
};

// ✅ Fetch products by category (mix local + dummy)
export const fetchProductsByCategory = async (category) => {
  try {
    // fetch from dummyjson category
    const response = await fetch(`https://dummyjson.com/products/category/${category}`);
    const data = await response.json();

    // Local products matching the category
    const localMatches = customProducts.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );

    return [...localMatches, ...(data.products || [])];
  } catch (error) {
    console.error("API error:", error);

    // fallback to local category only
    return customProducts.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }
};
