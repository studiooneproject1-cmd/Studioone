import React from "react";
import CreateNewSlider from "@/components/slider/createNewSlider";
import { addSlider } from "@/app/models/db/lib/actions/sliders";
import { getCategories } from "@/app/models/db/lib/actions/projects";

async function page() {
  const categories = await getCategories();

  return (
    <>
      <CreateNewSlider action={addSlider} categories={categories} />
    </>
  );
}

export default page;
