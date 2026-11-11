"use client";

import { ColumnDef } from "@tanstack/react-table";
import { CategoryData } from "@/types/index";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowUpDown } from "lucide-react";

export const categoriesColumns: ColumnDef<CategoryData>[] = [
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
    accessorKey: "id",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1.5 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        ID
        <ArrowUpDown className="h-3.5 w-3.5 text-gray-500" />
      </button>
    ),
    cell: ({ row }) => {
      const id = row.getValue("id") as string;
      return <div className="text-gray-500 font-mono text-xs">{id}</div>;
    },
    enableSorting: true,
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1.5 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Name (EN)
        <ArrowUpDown className="h-3.5 w-3.5 text-gray-500" />
      </button>
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return <div className="text-gray-900 font-semibold text-sm">{name}</div>;
    },
    enableSorting: true,
  },
  {
    accessorKey: "name_ar",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-1.5 cursor-pointer font-semibold text-gray-700 text-xs uppercase"
      >
        Name (AR)
        <ArrowUpDown className="h-3.5 w-3.5 text-gray-500" />
      </button>
    ),
    cell: ({ row }) => {
      const name_ar = row.getValue("name_ar") as string;
      return <div className="text-gray-800 font-medium text-sm" dir="rtl">{name_ar}</div>;
    },
    enableSorting: true,
  },
  {
    accessorKey: "created_at",
    header: "Created At",
    cell: ({ row }) => {
      const val = row.getValue("created_at") as Date | string | undefined;
      if (!val) return <span className="text-gray-400 text-xs">-</span>;
      const d = new Date(val);
      return <span className="text-gray-500 text-xs">{d.toLocaleDateString()}</span>;
    },
    enableSorting: false,
  },
];
