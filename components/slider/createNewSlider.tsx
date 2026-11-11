"use client";
import { type slidersData } from "@/types";
import ImageUploader from "@/components/imageUpload";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { ArrowLeft } from "lucide-react";

interface Category {
  id: string;
  name: string;
  name_ar: string;
}

interface Props {
  action: (formData: FormData) => Promise<any>;
  categories?: Category[];
}

export default function AddSliderForm({ action, categories = [] }: Props) {
  const router = useRouter();

  const [linkType, setLinkType] = useState<"custom" | "category">("custom");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const [form, setForm] = useState<slidersData>({
    title: "",
    title_ar: "",
    description: "",
    description_ar: "",
    image: "",
    button_link: "",
    button_name: "",
    button_name_ar: "",
  });

  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUploadComplete = (url: string) => {
    setForm({ ...form, image: url });
  };

  const handleUploadError = (error: Error) => {
    console.error(error);
    setToast({ message: `Upload failed: ${error.message}`, type: "error" });
    setTimeout(() => setToast(null), 3000);
  };

  const handleImageDelete = () => {
    setForm({ ...form, image: "" });
  };

  const handleFormSubmit = () => {
    let finalButtonLink = form.button_link.trim();
    if (linkType === "category") {
      if (!selectedCategoryId) {
        setToast({ message: "Please select a category.", type: "error" });
        return;
      }
      finalButtonLink = `/projects?category=${selectedCategoryId}`;
    } else {
      if (!finalButtonLink) {
        setToast({
          message: "Please enter a button link or switch to select a category.",
          type: "error",
        });
        return;
      }
    }

    startTransition(async () => {
      try {
        const formData = new FormData();

        formData.append("title", form.title);
        formData.append("title_ar", form.title_ar);

        formData.append("description", form.description);
        formData.append("description_ar", form.description_ar);

        formData.append("button_link", finalButtonLink);
        formData.append("button_name", form.button_name);
        formData.append("button_name_ar", form.button_name_ar);

        formData.append("image", form.image ?? "");

        await action(formData);

        setToast({ message: "Slider added successfully!", type: "success" });

        setTimeout(() => {
          setToast(null);
          router.replace("/admin/dashboard/slider");
        }, 1200);
      } catch (error) {
        console.error(error);
        setToast({ message: "Failed to add slider.", type: "error" });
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
          onClick={() => router.replace("/admin/dashboard/slider")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition mb-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sliders
        </button>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Add New Slide
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Configure the title, description, image, and button for this hero slide.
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
          {/* Section: Slide Titles */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Slide Headlines
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Title (English)
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Modern Architecture & Design"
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
                  placeholder="مثال: التصميم المعماري الحديث"
                  value={form.title_ar}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Slide Descriptions */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Slide Descriptions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Description (English)
                </label>
                <textarea
                  name="description"
                  rows={4}
                  placeholder="Brief description about this slide..."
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
                  placeholder="وصف موجز عن هذه الشريحة..."
                  value={form.description_ar}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition resize-y shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Button Action & Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Call To Action Button
            </h2>

            {/* Destination Mode Selector */}
            <div className="space-y-3 mb-5">
              <label className="text-sm font-medium text-gray-700 block">
                <span className="text-red-500">*</span> Where should the button navigate?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition ${
                    linkType === "custom"
                      ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600/30"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="linkType"
                    value="custom"
                    checked={linkType === "custom"}
                    onChange={() => setLinkType("custom")}
                    className="mt-0.5 text-blue-600"
                  />
                  <div>
                    <span className="text-sm font-semibold text-gray-900 block">
                      Custom URL / Internal Page
                    </span>
                    <span className="text-xs text-gray-500 block mt-0.5">
                      Navigate to any specific page (e.g. /about, /services)
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition ${
                    linkType === "category"
                      ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600/30"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="linkType"
                    value="category"
                    checked={linkType === "category"}
                    onChange={() => setLinkType("category")}
                    className="mt-0.5 text-blue-600"
                  />
                  <div>
                    <span className="text-sm font-semibold text-gray-900 block">
                      Filter Project Category
                    </span>
                    <span className="text-xs text-gray-500 block mt-0.5">
                      Opens /projects with a chosen category pre-selected
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* Dynamic Link Input / Selector */}
            <div className="mb-5">
              {linkType === "custom" ? (
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    <span className="text-red-500">*</span> Target URL / Page Path
                  </label>
                  <input
                    type="text"
                    name="button_link"
                    placeholder="e.g. /about or /services"
                    value={form.button_link}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs font-mono"
                    required={linkType === "custom"}
                  />
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    <span className="text-red-500">*</span> Select Category
                  </label>
                  <select
                    value={selectedCategoryId}
                    onChange={(e) => setSelectedCategoryId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                    required={linkType === "category"}
                  >
                    <option value="">-- Choose a category --</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} / {cat.name_ar}
                      </option>
                    ))}
                  </select>
                  {selectedCategoryId && (
                    <p className="text-xs text-gray-500 font-mono mt-1">
                      Target URL: <code>/projects?category={selectedCategoryId}</code>
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Button Labels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Button Label (English)
                </label>
                <input
                  type="text"
                  name="button_name"
                  placeholder="e.g. Discover More"
                  value={form.button_name}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Button Label (Arabic)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  name="button_name_ar"
                  placeholder="مثال: اكتشف المزيد"
                  value={form.button_name_ar}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Slide Image */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Slide Image
            </h2>
            <div className="max-w-md">
              <label className="text-sm font-medium text-gray-700 block mb-2">
                <span className="text-red-500">*</span> Upload High-Resolution Slide Image
              </label>
              <ImageUploader
                endpoint="slider"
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
              onClick={() => router.replace("/admin/dashboard/slider")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition cursor-pointer shadow-xs disabled:opacity-60"
              disabled={isPending}
            >
              {isPending ? "Adding Slide..." : "Add Slide"}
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
