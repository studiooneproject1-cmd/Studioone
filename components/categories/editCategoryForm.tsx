"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { type CategoryData } from "@/types";
import { editCategory } from "@/app/models/db/lib/actions/categories";
import { ArrowLeft } from "lucide-react";

interface Props {
  category: CategoryData;
}

export default function EditCategoryForm({ category }: Props) {
  const router = useRouter();

  const [form, setForm] = useState({
    name: category.name ?? "",
    name_ar: category.name_ar ?? "",
  });

  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = () => {
    if (!form.name.trim() || !form.name_ar.trim()) {
      setToast({ message: "Both English and Arabic names are required", type: "error" });
      setTimeout(() => setToast(null), 3000);
      return;
    }

    startTransition(async () => {
      try {
        await editCategory({
          id: category.id!,
          name: form.name.trim(),
          name_ar: form.name_ar.trim(),
        });

        setToast({ message: "Category updated successfully!", type: "success" });
        setTimeout(() => {
          setToast(null);
          router.replace("/admin/dashboard/categories");
        }, 1200);
      } catch (error: any) {
        console.error(error);
        setToast({
          message: error?.message || "Failed to update category.",
          type: "error",
        });
        setTimeout(() => setToast(null), 3000);
      }
    });
  };

  return (
    <div className="w-full max-w-3xl space-y-6">
      {/* Back button & Page title */}
      <div>
        <button
          type="button"
          onClick={() => router.replace("/admin/dashboard/categories")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition mb-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Categories
        </button>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Edit Category
          </h1>
          <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md border border-gray-200">
            ID: {category.id}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Update the category name in English and Arabic.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleFormSubmit();
        }}
        className="space-y-6"
      >
        <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8 shadow-xs space-y-6">
          <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider pb-2 border-b border-gray-100">
            Category Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* NAME EN */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">
                <span className="text-red-500">*</span> Category Name (English)
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                required
              />
            </div>

            {/* NAME AR */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">
                <span className="text-red-500">*</span> Category Name (Arabic)
              </label>
              <input
                type="text"
                dir="rtl"
                name="name_ar"
                value={form.name_ar}
                onChange={handleInputChange}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                required
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
            <button
              type="button"
              className="px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 text-sm font-medium transition cursor-pointer shadow-2xs"
              onClick={() => router.replace("/admin/dashboard/categories")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition cursor-pointer shadow-xs disabled:opacity-60"
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </form>

      {/* TOAST */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-lg shadow-lg text-white font-medium transition-all duration-300 ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
