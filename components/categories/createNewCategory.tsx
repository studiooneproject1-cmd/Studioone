"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface Props {
  action: (formData: FormData) => Promise<any>;
}

export default function AddCategoryForm({ action }: Props) {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    name_ar: "",
  });

  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = () => {
    if (!form.name.trim() || !form.name_ar.trim()) {
      setToast({ message: "Both English and Arabic names are required", type: "error" });
      setTimeout(() => setToast(null), 3000);
      return;
    }

    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.append("name", form.name.trim());
        formData.append("name_ar", form.name_ar.trim());

        await action(formData);

        setToast({ message: "Category added successfully!", type: "success" });

        setTimeout(() => {
          setToast(null);
          router.replace("/admin/dashboard/categories");
        }, 1200);
      } catch (error: any) {
        console.error(error);
        setToast({
          message: error?.message || "Failed to add category.",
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
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Add New Category
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Create a new category for grouping portfolio projects and home slider targets.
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
                placeholder="e.g. Interior Design"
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
                placeholder="مثال: التصميم الداخلي"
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
              {isPending ? "Adding..." : "Add Category"}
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
