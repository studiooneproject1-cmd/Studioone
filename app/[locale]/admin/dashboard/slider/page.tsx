import { sliderColumns } from "@/components/columns/slider-columns";
import { DataTable } from "@/components/data-table";
import { deleteSlider } from "@/app/models/db/lib/actions/sliders";
import NavigationButton from "@/components/NavigationButton";
import { Card, CardContent } from "@/components/ui/card";
import { Image as ImageIcon, Plus } from "lucide-react";
import { getAllSliders } from "@/app/models/db/lib/services/sliders";

export default async function SliderTable() {
  const allSliders = (await getAllSliders()) || [];

  return (
    <div className="w-full space-y-6">
      {/* Header with Title and Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Hero Sliders
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {allSliders.length} {allSliders.length === 1 ? "slide" : "slides"}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage the hero banner slides displayed on the home page.
          </p>
        </div>

        <NavigationButton
          routeName="newslide"
          value="+ Add New Slide"
          className="self-start sm:self-auto shadow-xs"
        />
      </div>

      {/* Content Area */}
      {allSliders.length === 0 ? (
        <Card className="w-full h-80 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 bg-white rounded-xl shadow-2xs">
          <CardContent className="flex flex-col items-center text-center p-8">
            <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-4">
              <ImageIcon className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-gray-900 text-lg font-semibold">
              No Slides Found
            </h3>
            <p className="text-gray-500 text-sm max-w-sm mt-1 mb-6">
              You haven&apos;t added any hero slides yet. Create your first slide to display on the home page.
            </p>
            <NavigationButton
              routeName="newslide"
              value="Add First Slide"
            />
          </CardContent>
        </Card>
      ) : (
        <DataTable
          columns={sliderColumns}
          data={allSliders}
          routeName="slider"
          deleteAction={deleteSlider}
        />
      )}
    </div>
  );
}
