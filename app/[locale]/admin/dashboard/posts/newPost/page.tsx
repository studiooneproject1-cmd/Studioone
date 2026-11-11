import React from "react";
import CreateNewPost from "@/components/posts/createNewPost";
import { addPost } from "@/app/models/db/lib/actions/posts";
import { getCategories } from "@/app/models/db/lib/actions/projects";

export default async function Page() {
  const categories = await getCategories().catch(() => []);

  return <CreateNewPost action={addPost} categories={categories} />;
}
