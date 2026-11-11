import { getPostById } from "@/app/models/db/lib/actions/posts";
import { getCategories } from "@/app/models/db/lib/actions/projects";
import EditPostForm from "@/components/posts/editPostForm";

interface PageProps {
  params: { id: string };
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const [post, categories] = await Promise.all([
    getPostById(id),
    getCategories().catch(() => []),
  ]);

  return <EditPostForm post={post} categories={categories} />;
}
