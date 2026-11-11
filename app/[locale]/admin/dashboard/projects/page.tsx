import { projectsColumns } from "@/components/columns/projects_columns";
import { DataTable } from "@/components/data-table";
import { deleteProject } from "@/app/models/db/lib/actions/projects";
import { getAllProjects } from "@/app/models/db/lib/services/projects";
import NavigationButton from "@/components/NavigationButton";
import { Card, CardContent } from "@/components/ui/card";
import { Crown } from "lucide-react";
import type { ProjectData } from "@/types/index";

export default async function ProjectsTable() {
  const allProjectsRaw = (await getAllProjects()) || [];

  const projectsOnly = allProjectsRaw.filter((p) => p.project_id !== null);

  const allProjects: ProjectData[] = projectsOnly.map((p) => ({
    id: p.project_id?.toString(),
    title: p.project_title ?? "",
    title_ar: p.project_title_ar ?? "",
    description: p.project_description ?? "",
    description_ar: p.project_description_ar ?? "",
    image: p.project_image ?? "",
    category_id: p.category_id?.toString(),
    category_name: p.category_name ?? "",
    is_recent: p.project_is_recent ?? false,
  }));

  return (
    <div className="w-full space-y-6">
      {/* Header with Title and Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Projects
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {allProjects.length} {allProjects.length === 1 ? "project" : "projects"}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Manage your company portfolio projects displayed on the website.
          </p>
        </div>

        <NavigationButton
          routeName="newProject"
          value="+ Add New Project"
          className="self-start sm:self-auto shadow-xs"
        />
      </div>

      {/* Content Area */}
      {allProjects.length === 0 ? (
        <Card className="w-full h-80 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 bg-white rounded-xl shadow-2xs">
          <CardContent className="flex flex-col items-center text-center p-8">
            <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-4">
              <Crown className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-gray-900 text-lg font-semibold">
              No Projects Found
            </h3>
            <p className="text-gray-500 text-sm max-w-sm mt-1 mb-6">
              You haven&apos;t added any projects yet. Create your first project to showcase your work.
            </p>
            <NavigationButton
              routeName="newProject"
              value="Add First Project"
            />
          </CardContent>
        </Card>
      ) : (
        <DataTable
          columns={projectsColumns}
          data={allProjects}
          routeName="projects"
          deleteAction={deleteProject}
        />
      )}
    </div>
  );
}
