"use server";

import { pool } from "@/app/models/db/lib/index";
import { postData } from "@/types/index";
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

function revalidatePostPaths() {
  revalidatePath("/[locale]/(root)/(home)", "page");
  revalidatePath("/[locale]/(root)/about", "page");
  revalidatePath("/[locale]/(root)/mission-vision", "page");
  revalidatePath("/en");
  revalidatePath("/ar");
  revalidatePath("/en/about");
  revalidatePath("/ar/about");
  revalidatePath("/en/mission-vision");
  revalidatePath("/ar/mission-vision");
  revalidatePath("/[locale]/admin/dashboard/posts", "page");
}


export async function addPost(formData: FormData): Promise<postData> {
  const session = (await getServerSession(authOptions)) as SessionWithToken;
  if (!session?.user?.token) throw new Error("Unauthorized");

  const token = session.user.token;

  let payload: UserPayload;
  try {
    payload = jwt.verify(token, process.env.NEXTAUTH_SECRET!) as UserPayload;
    if (payload.role !== "admin")
      throw new Error("Forbidden: You do not have permission to add a post");
  } catch (err) {
    console.error("JWT verify error:", err);
    throw new Error("Invalid token");
  }

  const small_header = formData.get("small_header")?.toString().trim() || "";
  const small_header_ar =
    formData.get("small_header_ar")?.toString().trim() || "";
  const name = formData.get("name")?.toString().trim() || "";
  const name_ar = formData.get("name_ar")?.toString().trim() || "";
  const description = formData.get("description")?.toString().trim() || "";
  const description_ar =
    formData.get("description_ar")?.toString().trim() || "";
  const button_name = formData.get("button_name")?.toString().trim() || "";
  const button_name_ar =
    formData.get("button_name_ar")?.toString().trim() || "";
  const button_link = formData.get("button_link")?.toString().trim() || "";
  const image = formData.get("image")?.toString().trim() || "";

  if (
    !small_header ||
    !small_header_ar ||
    !name ||
    !name_ar ||
    !description ||
    !description_ar ||
    !button_name ||
    !button_name_ar ||
    !button_link ||
    !image
  ) {
    throw new Error("All required fields must be provided");
  }

  const result = await pool.query<postData>(
    `INSERT INTO posts 
     (small_header, small_header_ar, name, name_ar, description, description_ar, button_name, button_name_ar, button_link, image)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     RETURNING *`,
    [
      small_header,
      small_header_ar,
      name,
      name_ar,
      description,
      description_ar,
      button_name,
      button_name_ar,
      button_link,
      image,
    ]
  );

  revalidatePostPaths();
  return result.rows[0];
}

export async function getPostById(id: string): Promise<postData> {
  const session = (await getServerSession(authOptions)) as SessionWithToken;
  if (!session?.user?.token) throw new Error("Unauthorized");

  const token = session.user.token;

  let payload: UserPayload;
  try {
    payload = jwt.verify(token, process.env.NEXTAUTH_SECRET!) as UserPayload;
    if (payload.role !== "admin")
      throw new Error("Forbidden: You do not have permission to get a post");
  } catch (err) {
    console.error("JWT verify error:", err);
    throw new Error("Invalid token");
  }

  const result = await pool.query<postData>(
    `SELECT * FROM posts WHERE id = $1`,
    [id]
  );

  if (!result.rows[0]) throw new Error("Post not found");

  return result.rows[0];
}


export async function editPost(data: {
  postId: string;
  small_header: string;
  small_header_ar: string;
  name: string;
  name_ar: string;
  description: string;
  description_ar: string;
  button_name: string;
  button_name_ar: string;
  button_link: string;
  image: string;
}): Promise<postData> {
  const session = (await getServerSession(authOptions)) as SessionWithToken;
  if (!session?.user?.token) throw new Error("Unauthorized");

  const token = session.user.token;

  let payload: UserPayload;
  try {
    payload = jwt.verify(token, process.env.NEXTAUTH_SECRET!) as UserPayload;
    if (payload.role !== "admin")
      throw new Error("Forbidden: You do not have permission to edit a post");
  } catch (err) {
    console.error("JWT verify error:", err);
    throw new Error("Invalid token");
  }

  const {
    postId,
    small_header,
    small_header_ar,
    name,
    name_ar,
    description,
    description_ar,
    button_name,
    button_name_ar,
    button_link,
    image,
  } = data;

  if (
    !small_header ||
    !small_header_ar ||
    !name ||
    !name_ar ||
    !description ||
    !description_ar ||
    !button_name ||
    !button_name_ar ||
    !button_link ||
    !image
  ) {
    throw new Error("All required fields must be provided");
  }

  const result = await pool.query<postData>(
    `UPDATE posts
     SET small_header=$1, small_header_ar=$2, 
         name=$3, name_ar=$4, 
         description=$5, description_ar=$6,
         button_name=$7, button_name_ar=$8,
         button_link=$9, image=$10
     WHERE id=$11
     RETURNING *`,
    [
      small_header,
      small_header_ar,
      name,
      name_ar,
      description,
      description_ar,
      button_name,
      button_name_ar,
      button_link,
      image,
      postId,
    ]
  );

  if (!result.rows[0]) throw new Error("Post not found or update failed");

  revalidatePostPaths();
  return result.rows[0];
}


export async function deletePost(id: string) {
  const session = (await getServerSession(authOptions)) as SessionWithToken;
  if (!session?.user?.token) throw new Error("Unauthorized");

  const token = session.user.token;

  let payload: UserPayload;
  try {
    payload = jwt.verify(token, process.env.NEXTAUTH_SECRET!) as UserPayload;
    if (payload.role !== "admin")
      throw new Error(
        "Forbidden: You do not have permission to delete a post"
      );
  } catch (err) {
    console.error("JWT verify error:", err);
    throw new Error("Invalid token");
  }

  await pool.query(`DELETE FROM posts WHERE id = $1`, [id]);
  revalidatePostPaths();
}
