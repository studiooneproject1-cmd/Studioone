"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {  Trash2 } from "lucide-react";
export default function DeleteButton({
  id,
  deleteAction,
}: {
  id: string;
  deleteAction: (id: string) => Promise<void>;
}) {
    const [open, setOpen] = useState<boolean>(false)
 const [loading, setLoading] = useState<boolean>(false);

 const handleConfirm= async ()=>{
    setLoading(true);
    await deleteAction(id); 
    setLoading(false);
    setOpen(false);
    
 }
    
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="h-8 w-8 inline-flex items-center justify-center rounded-md border border-gray-200 bg-white text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-200 transition cursor-pointer shadow-2xs"
          title="Delete"
        >
          <Trash2 className="w-4 h-4 text-red-600" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[420px] bg-white text-gray-900">
        <DialogHeader>
          <DialogTitle className="text-gray-900 text-lg font-bold">Confirm Deletion</DialogTitle>
          <DialogDescription className="text-gray-600 text-sm mt-1">
            Are you sure you want to delete this item? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-5 flex justify-end gap-2.5">
          <DialogTrigger asChild>
            <button
              type="button"
              className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition cursor-pointer"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
          </DialogTrigger>
          <button
            type="button"
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium transition cursor-pointer shadow-xs disabled:opacity-60"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
