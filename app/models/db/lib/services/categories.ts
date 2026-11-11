import { pool } from "../index";
import { CategoryData } from "@/types/index";

type Locale = "en" | "ar";

export const getAllCategories = async (): Promise<CategoryData[]> => {
  const result = await pool.query<CategoryData>(
    "SELECT id, name, name_ar, created_at FROM categories ORDER BY id ASC"
  );
  return result.rows;
};

export const getCategoriesByLocale = async (
  locale: Locale
): Promise<CategoryData[]> => {
  const categories = await getAllCategories();
  return categories.map((cat) => ({
    ...cat,
    name: locale === "ar" ? cat.name_ar : cat.name,
  }));
};
