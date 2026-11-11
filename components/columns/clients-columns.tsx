"use client";
import { ColumnDef } from "@tanstack/react-table";
import { clientsData } from "@/types/index";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowUpDown } from "lucide-react";
import Image from "next/image";

export const clientsColumns: ColumnDef<clientsData>[] = [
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
    header: "Logo",
    cell: ({ row }) => {
      const image = row.getValue("image") as string;
      const name = row.getValue("name") as string;
      return (
        <div className="relative w-16 h-12 rounded-lg border border-gray-200 bg-white p-1 shadow-2xs shrink-0 flex items-center justify-center overflow-hidden">
          <Image
            src={image || "/placeholder-logo.png"}
            alt={name || "Client logo"}
            fill
            className="object-contain p-1"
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
        Client Name
        <ArrowUpDown className="h-3.5 w-3.5 text-gray-500" />
      </button>
    ),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return <span className="text-gray-900 font-medium text-sm">{name}</span>;
    },
    enableSorting: true,
  },
];
