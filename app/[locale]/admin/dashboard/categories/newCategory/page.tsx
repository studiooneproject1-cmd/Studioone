import React from "react";
import CreateNewCategory from "@/components/categories/createNewCategory";
import { addCategory } from "@/app/models/db/lib/actions/categories";

export default function Page() {
  return (
    <div className="p-5">
      <CreateNewCategory action={addCategory} />
    </div>
  );
}
