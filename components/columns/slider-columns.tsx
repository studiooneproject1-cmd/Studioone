"use client";
import { ColumnDef } from "@tanstack/react-table";
import { slidersData } from "@/types/index";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowUpDown } from "lucide-react";
import Image from "next/image";

export const sliderColumns: ColumnDef<slidersData>[] = [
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
            src={image || "/placeholder-logo.png"}
            alt={title || "slide"}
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
      const title = row.original.title;
      const title_ar = row.original.title_ar;
      return (
        <div className="flex flex-col gap-0.5">
          <span className="text-gray-900 font-semibold text-sm">{title}</span>
          {title_ar && <span className="text-gray-500 text-xs">{title_ar}</span>}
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
        Description
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const text = row.getValue("description") as string;
      return (
        <div className="text-gray-600 line-clamp-2 max-w-[260px] text-xs leading-relaxed">
          {text}
        </div>
      );
    },
    enableSorting: true,
  },
  {
    accessorKey: "button_name",
    header: "Button",
    cell: ({ row }) => {
      const name = row.original.button_name;
      const name_ar = row.original.button_name_ar;
      return (
        <div className="flex flex-col">
          <span className="text-xs font-medium text-gray-800">{name}</span>
          {name_ar && <span className="text-[11px] text-gray-400">{name_ar}</span>}
        </div>
      );
    },
    enableSorting: false,
  },
  {
    accessorKey: "button_link",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Link
        <ArrowUpDown className="h-3.5 w-3.5" />
      </button>
    ),
    cell: ({ row }) => {
      const text = (row.getValue("button_link") as string) || "";
      const isCategory = text.includes("category=");
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono max-w-[200px] truncate ${
            isCategory
              ? "bg-purple-50 text-purple-700 border border-purple-200"
              : "bg-blue-50 text-blue-700 border border-blue-200"
          }`}
          title={text}
        >
          {text}
        </span>
      );
    },
    enableSorting: true,
  },



];
