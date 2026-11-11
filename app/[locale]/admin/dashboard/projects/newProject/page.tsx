import React from "react";
import CreateNewProject from "@/components/projects/createNewProject";
import { addProject, getCategories } from "@/app/models/db/lib/actions/projects";

async function Page() {
  const categories = await getCategories();

  return <CreateNewProject action={addProject} categories={categories} />;
}

export default Page;
