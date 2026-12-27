"use client";
import { ColumnDef } from "@tanstack/react-table";
import { ProjectData } from "@/types";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowUpDown } from "lucide-react";
import Image from "next/image";

export const projectsColumns: ColumnDef<ProjectData>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "image",
    header: "Image",
    cell: ({ row }) => {
      const image = row.getValue("image") as string;
      const title = row.getValue("title") as string;
      return (
        <div className="relative w-20 h-12 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shadow-2xs shrink-0">
          <Image
            src={image || "/placeholder-project.png"}
            alt={title || "project"}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      );
    },
    enableSorting: false,
  },
  {
    accessorKey: "title",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Title
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const title = row.original.title?.trim();
      const title_ar = row.original.title_ar?.trim();
      if (!title && !title_ar) {
        return <span className="text-gray-400 italic text-xs">No title</span>;
      }
      return (
        <div className="flex flex-col gap-0.5">
          {title && (
            <span className="text-gray-900 font-semibold text-sm">{title}</span>
          )}
          {title_ar && (
            <span className="text-gray-500 text-xs" dir="rtl">
              {title_ar}
            </span>
          )}


        </div>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "category_name",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Category
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const category = row.getValue("category_name") as string;
      if (!category) return <span className="text-gray-400 text-xs">-</span>;
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
          {category}
        </span>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "description",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Description
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const text = (row.getValue("description") as string | null)?.trim();
      if (!text) {
        return <span className="text-gray-400 italic text-xs">No description</span>;
      }
      return (
        <div className="text-gray-600 line-clamp-2 max-w-[260px] text-xs leading-relaxed">
          {text}
        </div>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "is_recent",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Status
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const isRecent = row.getValue("is_recent") as boolean;
      return isRecent ? (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Recent
        </span>
      ) : (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
          Standard
        </span>
      );
    },
    enableSorting: true,
  },
];
