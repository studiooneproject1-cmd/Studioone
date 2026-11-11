"use client";
import { type servicesData } from "@/types";
import ImageUploader from "@/components/imageUpload";
import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface Props {
  action: (formData: FormData) => Promise<any>;
}

export default function AddServicesForm({ action }: Props) {
  const router = useRouter();

  const [form, setForm] = useState<servicesData>({
    name: "",
    name_ar: "",
    description: "",
    description_ar: "",
    image: "",
    short_description: "",
    short_description_ar: "",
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
    if (!form.image) {
      setToast({ message: "Please upload an image for the service.", type: "error" });
      return;
    }

    startTransition(async () => {
      try {
        const formData = new FormData();

        formData.append("name", form.name);
        formData.append("name_ar", form.name_ar);

        formData.append("description", form.description);
        formData.append("description_ar", form.description_ar);

        formData.append("short_description", form.short_description);
        formData.append("short_description_ar", form.short_description_ar);

        formData.append("image", form.image ?? "");

        await action(formData);

        setToast({ message: "Service added successfully!", type: "success" });

        setTimeout(() => {
          setToast(null);
          router.replace("/admin/dashboard/services");
        }, 1200);
      } catch (error) {
        console.error(error);
        setToast({ message: "Failed to add service.", type: "error" });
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
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Add New Service
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Fill in the details below to publish a new service on your website.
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

          {/* Section: Image */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Service Image
            </h2>
            <div className="max-w-md">
              <label className="text-sm font-medium text-gray-700 block mb-2">
                <span className="text-red-500">*</span> Upload Service Image
              </label>
              <ImageUploader
                endpoint="service"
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
              onClick={() => router.replace("/admin/dashboard/services")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition cursor-pointer shadow-xs disabled:opacity-60"
              disabled={isPending}
            >
              {isPending ? "Adding..." : "Add Service"}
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
