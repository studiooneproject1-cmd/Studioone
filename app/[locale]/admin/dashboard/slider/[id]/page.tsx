
import { getSliderById } from "@/app/models/db/lib/actions/sliders";
import { getCategories } from "@/app/models/db/lib/actions/projects";
import EditSliderForm from "@/components/slider/editSlidersForm";

interface PageProps {
  params: { id: string };
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const slider = await getSliderById(id);
  const categories = await getCategories();

  return <EditSliderForm slider={slider} categories={categories} />;
}
