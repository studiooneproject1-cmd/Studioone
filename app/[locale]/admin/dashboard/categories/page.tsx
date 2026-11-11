import { categoriesColumns } from "@/components/columns/categories-columns";
import { DataTable } from "@/components/data-table";
import { deleteCategory } from "@/app/models/db/lib/actions/categories";
import NavigationButton from "@/components/NavigationButton";
import { Card, CardContent } from "@/components/ui/card";
import { Layers } from "lucide-react";
import { getAllCategories } from "@/app/models/db/lib/services/categories";

export default async function CategoriesTable() {
  const allCategories = (await getAllCategories()) || [];

  return (
    <div className="w-full space-y-6">
      {/* Header with Title and Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Project Categories
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
              {allCategories.length} {allCategories.length === 1 ? "category" : "categories"}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage categories used to group projects and filter home slider buttons.
          </p>
        </div>

        <NavigationButton
          routeName="newCategory"
          value="+ Add New Category"
          className="self-start sm:self-auto shadow-xs"
        />
      </div>

      {/* Content Area */}
      {allCategories.length === 0 ? (
        <Card className="w-full h-80 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 bg-white rounded-xl shadow-2xs">
          <CardContent className="flex flex-col items-center text-center p-8">
            <div className="w-14 h-14 rounded-full bg-purple-50 flex items-center justify-center mb-4">
              <Layers className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-gray-900 text-lg font-semibold">
              No Categories Found
            </h3>
            <p className="text-gray-500 text-sm max-w-sm mt-1 mb-6">
              You haven&apos;t created any project categories yet. Add categories to organize your portfolio projects.
            </p>
            <NavigationButton
              routeName="newCategory"
              value="Add First Category"
            />
          </CardContent>
        </Card>
      ) : (
        <DataTable
          columns={categoriesColumns}
          data={allCategories}
          routeName="categories"
          deleteAction={deleteCategory}
        />
      )}
    </div>
  );
}
