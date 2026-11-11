import { getCategoryById } from "@/app/models/db/lib/actions/categories";
import EditCategoryForm from "@/components/categories/editCategoryForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const category = await getCategoryById(id);

  return <EditCategoryForm category={category} />;
}
