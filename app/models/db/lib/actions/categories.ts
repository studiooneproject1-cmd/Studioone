"use server";

import { pool } from "@/app/models/db/lib/index";
import type { CategoryData } from "@/types/index";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/models/db/authOptions";
import jwt from "jsonwebtoken";
import { revalidatePath } from "next/cache";

type UserPayload = {
  user_id: string;
  name: string;
  role: string;
  email?: string;
};

interface SessionWithToken {
  user?: {
    name?: string;
    email?: string;
    token?: string;
  };
}

function revalidateCategoryPaths() {
  revalidatePath("/[locale]/(root)/(home)", "page");
  revalidatePath("/[locale]/(root)/projects", "page");
  revalidatePath("/[locale]/(root)/projects/[id]", "page");
  revalidatePath("/en");
  revalidatePath("/ar");
  revalidatePath("/en/projects");
  revalidatePath("/ar/projects");
  revalidatePath("/[locale]/admin/dashboard/categories", "page");
  revalidatePath("/[locale]/admin/dashboard/projects", "page");
  revalidatePath("/[locale]/admin/dashboard/slider", "page");
}

async function verifyAdmin(): Promise<UserPayload> {
  const session = (await getServerSession(authOptions)) as SessionWithToken;
  if (!session?.user?.token) throw new Error("Unauthorized");

  const token = session.user.token;
  try {
    const payload = jwt.verify(
      token,
      process.env.NEXTAUTH_SECRET!
    ) as UserPayload;
    if (payload.role !== "admin") {
      throw new Error("Forbidden: You do not have permission to perform this action");
    }
    return payload;
  } catch (err) {
    console.error("JWT verify error:", err);
    throw new Error("Invalid token");
  }
}

export async function addCategory(formData: FormData): Promise<CategoryData> {
  await verifyAdmin();

  const name = formData.get("name")?.toString().trim() || "";
  const name_ar = formData.get("name_ar")?.toString().trim() || "";

  if (!name || !name_ar) {
    throw new Error("Both English and Arabic names are required");
  }

  const existing = await pool.query<CategoryData>(
    "SELECT id FROM categories WHERE LOWER(name) = LOWER($1) OR LOWER(name_ar) = LOWER($2) LIMIT 1",
    [name, name_ar]
  );

  if (existing.rows.length > 0) {
    throw new Error("A category with this English or Arabic name already exists");
  }

  const result = await pool.query<CategoryData>(
    `INSERT INTO categories (name, name_ar) VALUES ($1, $2) RETURNING *`,
    [name, name_ar]
  );

  revalidateCategoryPaths();

  return result.rows[0];
}

export async function getCategoryById(id: string): Promise<CategoryData> {
  await verifyAdmin();

  const result = await pool.query<CategoryData>(
    `SELECT * FROM categories WHERE id = $1`,
    [id]
  );

  if (!result.rows[0]) throw new Error("Category not found");
  return result.rows[0];
}

export async function editCategory(data: {
  id: string;
  name: string;
  name_ar: string;
}): Promise<CategoryData> {
  await verifyAdmin();

  const { id, name, name_ar } = data;

  if (!name?.trim() || !name_ar?.trim()) {
    throw new Error("Both English and Arabic names are required");
  }

  const existing = await pool.query<CategoryData>(
    "SELECT id FROM categories WHERE (LOWER(name) = LOWER($1) OR LOWER(name_ar) = LOWER($2)) AND id != $3 LIMIT 1",
    [name.trim(), name_ar.trim(), id]
  );

  if (existing.rows.length > 0) {
    throw new Error("Another category with this English or Arabic name already exists");
  }

  const result = await pool.query<CategoryData>(
    `UPDATE categories SET name = $1, name_ar = $2 WHERE id = $3 RETURNING *`,
    [name.trim(), name_ar.trim(), id]
  );

  if (!result.rows[0]) throw new Error("Category not found or update failed");

  revalidateCategoryPaths();

  return result.rows[0];
}

export async function deleteCategory(id: string): Promise<void> {
  await verifyAdmin();

  // Check if any projects are currently linked to this category
  const linkedProjects = await pool.query<{ count: string }>(
    `SELECT COUNT(*) as count FROM projects WHERE category_id = $1`,
    [id]
  );

  const count = parseInt(linkedProjects.rows[0]?.count || "0", 10);
  if (count > 0) {
    throw new Error(
      `Cannot delete this category because ${count} project(s) are currently assigned to it. Please reassign or delete those projects first.`
    );
  }

  await pool.query(`DELETE FROM categories WHERE id = $1`, [id]);

  revalidateCategoryPaths();
}
