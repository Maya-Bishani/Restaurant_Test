import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  timeout: 10000,
  headers: {
    Accept: "application/json",
    lang: "en"
  }
});
export async function getCategories() {
  try {
    const path = `/${import.meta.env.VITE_RESTAURANT_ID}/restaurant/categories/${import.meta.env.VITE_BRANCH_ID}`;
    const res = await api.get(path);
    console.log("API response:", res.data);
    return res.data?.data?.categories || [];
  } catch (err) {
    console.error("Error fetching categories:", err);
    return [];
  }
}
export async function getItemsByCategory(categoryId) {
  try {
    const path = `/${import.meta.env.VITE_RESTAURANT_ID}/restaurant/${import.meta.env.VITE_BRANCH_ID}`;
    const res = await api.get(path, { params: { cat: categoryId } });
    return res.data?.data?.items || [];
  } catch (err) {
    console.error("Error fetching items:", err);
    return [];
  }
}

export default api;
