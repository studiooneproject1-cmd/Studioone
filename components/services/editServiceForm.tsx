"use client";

import { type servicesData } from "@/types";
import ImageUploader from "@/components/imageUpload";
import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { editService } from "@/app/models/db/lib/actions/services";
import { ArrowLeft } from "lucide-react";

interface Props {
  service: servicesData;
}

interface serviceFormState {
  name: string;
  name_ar: string;
  description: string;
  description_ar: string;
  short_description: string;
  short_description_ar: string;
  image: string | null;
}

export default function EditServiceForm({ service }: Props) {
  const router = useRouter();

  const [form, setForm] = useState<serviceFormState>({
    name: service.name ?? "",
    name_ar: service.name_ar ?? "",
    description: service.description ?? "",
    description_ar: service.description_ar ?? "",
    image: service.image ?? null,
    short_description: service.short_description ?? "",
    short_description_ar: service.short_description_ar ?? "",
  });

  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleUploadComplete = (url: string) => setForm(prev => ({ ...prev, image: url }));
  const handleUploadError = (error: Error) => {
    console.error(error);
    setToast({ message: `Upload failed: ${error.message}`, type: "error" });
    setTimeout(() => setToast(null), 3000);
  };
  const handleImageDelete = () => setForm(prev => ({ ...prev, image: null }));

  const handleFormSubmit = () => {
    startTransition(async () => {
      try {
        await editService({
          serviceId: service.id!,
          name: form.name,
          name_ar: form.name_ar,
          description: form.description,
          description_ar: form.description_ar,
          image: form.image ?? null,
          short_description: form.short_description,
          short_description_ar: form.short_description_ar,
        });

        setToast({ message: "Service updated successfully!", type: "success" });
        setTimeout(() => {
          setToast(null);
          router.replace("/admin/dashboard/services");
        }, 1200);
      } catch (error) {
        console.error(error);
        setToast({ message: "Failed to update service.", type: "error" });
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
          onClick={() => router.replace("/admin/dashboard/services")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition mb-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </button>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Edit Service
          </h1>
          <span className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-600 border border-gray-200">
            ID: {service.id}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Update the titles, descriptions, and media for this service.
        </p>
      </div>

      <form
        onSubmit={e => {
          e.preventDefault();
          handleFormSubmit();
        }}
        className="space-y-6"
      >
        <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8 shadow-xs space-y-6">
          {/* Section: Service Names */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Service Names
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Service Name (English)
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Architectural Design"
                  value={form.name}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Service Name (Arabic)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  name="name_ar"
                  placeholder="مثال: التصميم المعماري"
                  value={form.name_ar}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Short Descriptions */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Short Descriptions (Teasers)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Short Description (English)
                </label>
                <textarea
                  name="short_description"
                  rows={3}
                  placeholder="A concise summary of the service..."
                  value={form.short_description}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition resize-y shadow-2xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Short Description (Arabic)
                </label>
                <textarea
                  dir="rtl"
                  name="short_description_ar"
                  rows={3}
                  placeholder="ملخص موجز عن الخدمة..."
                  value={form.short_description_ar}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition resize-y shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Full Detailed Descriptions */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Detailed Descriptions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Detailed Description (English)
                </label>
                <textarea
                  name="description"
                  rows={5}
                  placeholder="Comprehensive explanation of what this service includes..."
                  value={form.description}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition resize-y shadow-2xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Detailed Description (Arabic)
                </label>
                <textarea
                  dir="rtl"
                  name="description_ar"
                  rows={5}
                  placeholder="شرح تفصيلي لما تتضمنه هذه الخدمة..."
                  value={form.description_ar}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition resize-y shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Service Image */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Service Image
            </h2>
            <div className="max-w-md">
              <label className="text-sm font-medium text-gray-700 block mb-2">
                Upload New Image (Leave empty to keep current image)
              </label>
              <ImageUploader
                endpoint="service"
                initialImageUrl={form.image ?? undefined}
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
              onClick={() => router.replace("/admin/dashboard/services")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition cursor-pointer shadow-xs disabled:opacity-60"
              disabled={isPending}
            >
              {isPending ? "Saving Changes..." : "Save Changes"}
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
