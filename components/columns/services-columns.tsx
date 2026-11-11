"use client";
import { ColumnDef } from "@tanstack/react-table";
import { servicesData } from "@/types/index";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowUpDown } from "lucide-react";
import Image from "next/image";

export const servicesColumns: ColumnDef<servicesData>[] = [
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
      const name = row.getValue("name") as string;
      return (
        <div className="relative w-16 h-12 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 shadow-2xs shrink-0">
          <Image
            src={image || "/placeholder-logo.png"}
            alt={name || "service"}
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
    accessorKey: "name",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Service Name
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const name = row.original.name;
      const name_ar = row.original.name_ar;
      return (
        <div className="flex flex-col gap-0.5">
          <span className="text-gray-900 font-semibold text-sm">{name}</span>
          {name_ar && <span className="text-gray-500 text-xs" dir="rtl">{name_ar}</span>}
        </div>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "short_description",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Short Description
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const text = row.getValue("short_description") as string;
      const text_ar = row.original.short_description_ar;
      return (
        <div className="flex flex-col gap-0.5 max-w-[260px]">
          <span className="text-gray-700 text-xs line-clamp-2 leading-relaxed">{text}</span>
          {text_ar && (
            <span className="text-gray-400 text-2xs line-clamp-1" dir="rtl">
              {text_ar}
            </span>
          )}
        </div>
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
        Full Description
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const text = row.getValue("description") as string;
      return (
        <div className="text-gray-600 line-clamp-2 max-w-[280px] text-xs leading-relaxed">
          {text}
        </div>
      );
    },
    enableSorting: true,
  },
];
