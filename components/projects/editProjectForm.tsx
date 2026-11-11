"use client";

import { type ProjectData } from "@/types";
import ImageUploader from "@/components/imageUpload";
import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { editProject } from "@/app/models/db/lib/actions/projects";
import { ArrowLeft } from "lucide-react";

interface Category {
  id: string;
  name: string;
  name_ar: string;
}

interface Props {
  project: ProjectData;
  categories: Category[];
}

export default function EditProjectForm({ project, categories }: Props) {
  const router = useRouter();

  const [form, setForm] = useState({
    title: project.title ?? "",
    title_ar: project.title_ar ?? "",
    description: project.description ?? "",
    description_ar: project.description_ar ?? "",
    image: project.image ?? "",
    category_id: project.category_id ?? "",
    is_recent: project.is_recent ?? false,
  });

  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, is_recent: e.target.checked }));
  };

  const handleUploadComplete = (url: string) =>
    setForm((prev) => ({ ...prev, image: url }));

  const handleUploadError = (error: Error) => {
    console.error(error);
    setToast({ message: `Upload failed: ${error.message}`, type: "error" });
    setTimeout(() => setToast(null), 3000);
  };

  const handleImageDelete = () => setForm((prev) => ({ ...prev, image: "" }));

  const handleFormSubmit = () => {
    if (!form.category_id) {
      setToast({ message: "Please select a project category.", type: "error" });
      return;
    }

    startTransition(async () => {
      try {
        const selectedCategory = categories.find(
          (cat) => cat.id === form.category_id
        );

        await editProject({
          id: project.id!,
          title: form.title,
          title_ar: form.title_ar,
          description: form.description,
          description_ar: form.description_ar,
          image: form.image ?? "",
          category_name: selectedCategory?.name ?? "",
          is_recent: form.is_recent,
        });

        setToast({ message: "Project updated successfully!", type: "success" });
        setTimeout(() => {
          setToast(null);
          router.replace("/admin/dashboard/projects");
        }, 1200);
      } catch (error) {
        console.error(error);
        setToast({ message: "Failed to update project.", type: "error" });
        setTimeout(() => setToast(null), 3000);
      }
    });
  };

  return (
    <div className="w-full max-w-4xl space-y-6">
      {/* Back button & Page title */}
      <div>
        <button
          type="button"
          onClick={() => router.replace("/admin/dashboard/projects")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition mb-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </button>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Edit Project
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Update project information, categories, and showcase media.
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-gray-100 text-gray-600 border border-gray-200 self-start sm:self-auto">
            ID: {project.id}
          </span>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleFormSubmit();
        }}
        className="space-y-6"
      >
        <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8 shadow-xs space-y-6">
          {/* Section: Project Titles */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Project Titles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Title (English)
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Modern Villa Interior"
                  value={form.title}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Title (Arabic)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  name="title_ar"
                  placeholder="مثال: تصميم داخلي لفيلا عصرية"
                  value={form.title_ar}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Project Descriptions */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Project Descriptions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Description (English)
                </label>
                <textarea
                  name="description"
                  rows={4}
                  placeholder="Brief description about this project..."
                  value={form.description}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition resize-y shadow-2xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Description (Arabic)
                </label>
                <textarea
                  dir="rtl"
                  name="description_ar"
                  rows={4}
                  placeholder="وصف موجز عن هذا المشروع..."
                  value={form.description_ar}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition resize-y shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Category & Visibility */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Category &amp; Visibility
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Category
                </label>
                <select
                  name="category_id"
                  value={form.category_id}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} / {cat.name_ar}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Change the category assigned to this project.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  Highlighting
                </label>
                <label className="flex items-start gap-3 p-3.5 rounded-lg border border-gray-200 bg-gray-50/60 hover:bg-gray-50 cursor-pointer transition">
                  <input
                    type="checkbox"
                    name="is_recent"
                    checked={form.is_recent}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-900">
                      Mark as Recent Project
                    </span>
                    <span className="text-xs text-gray-500">
                      Feature this project in the &quot;Recent Projects&quot; or highlighted sections.
                    </span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Section: Project Cover Image */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Project Cover Image
            </h2>
            <div className="max-w-md">
              <label className="text-sm font-medium text-gray-700 block mb-2">
                Upload or Replace Project Cover Image
              </label>
              <ImageUploader
                endpoint="projects"
                initialImageUrl={form.image}
                onUploadComplete={handleUploadComplete}
                onUploadError={handleUploadError}
                onDelete={handleImageDelete}
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
            <button
              type="button"
              className="px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 text-sm font-medium transition cursor-pointer shadow-2xs"
              onClick={() => router.replace("/admin/dashboard/projects")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition cursor-pointer shadow-xs disabled:opacity-60"
              disabled={isPending}
            >
              {isPending ? "Updating..." : "Save Changes"}
            </button>
          </div>
        </div>
      </form>

      {/* TOAST NOTIFICATION */}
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
