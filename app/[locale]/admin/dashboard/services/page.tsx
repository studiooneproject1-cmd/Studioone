import { servicesColumns } from "@/components/columns/services-columns";
import { DataTable } from "@/components/data-table";
import { deleteService } from "@/app/models/db/lib/actions/services";
import NavigationButton from "@/components/NavigationButton";
import { Card, CardContent } from "@/components/ui/card";
import { Layers } from "lucide-react";
import { getAllServices } from "@/app/models/db/lib/services/services";

export default async function ServiceTable() {
  const allServices = (await getAllServices()) || [];

  return (
    <div className="w-full space-y-6">
      {/* Header with Title and Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Services
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {allServices.length} {allServices.length === 1 ? "service" : "services"}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage the services and offerings displayed on your website.
          </p>
        </div>

        <NavigationButton
          routeName="newService"
          value="+ Add New Service"
          className="self-start sm:self-auto shadow-xs"
        />
      </div>

      {/* Content Area */}
      {allServices.length === 0 ? (
        <Card className="w-full h-80 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 bg-white rounded-xl shadow-2xs">
          <CardContent className="flex flex-col items-center text-center p-8">
            <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-4">
              <Layers className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-gray-900 text-lg font-semibold mb-1">
              No Services Found
            </h3>
            <p className="text-gray-500 text-sm max-w-sm mb-6">
              You haven&apos;t added any services yet. Get started by creating your first service.
            </p>
            <NavigationButton
              routeName="newService"
              value="+ Add New Service"
              className="shadow-xs"
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <DataTable
            columns={servicesColumns}
            data={allServices}
            routeName="services"
            deleteAction={deleteService}
          />
        </div>
      )}
    </div>
  );
}
