"use client";

import { type postData } from "@/types";
import ImageUploader from "@/components/imageUpload";
import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { editPost } from "@/app/models/db/lib/actions/posts";
import { ArrowLeft } from "lucide-react";

interface Category {
  id: string;
  name: string;
  name_ar: string;
}

interface Props {
  post: postData;
  categories?: Category[];
}

interface postFormState {
  small_header: string;
  small_header_ar: string;
  name: string;
  name_ar: string;
  description: string;
  description_ar: string;
  button_name: string;
  button_name_ar: string;
  button_link: string;
  image: string | null;
}

export default function EditPostForm({ post, categories = [] }: Props) {
  const router = useRouter();

  const isCategoryLink = post.button_link?.startsWith("/projects?category=");
  let initialCategoryId = "";
  let initialCustomLink = post.button_link ?? "";

  if (isCategoryLink) {
    const param = post.button_link.split("/projects?category=")[1] || "";
    initialCategoryId = param.replace(/['"]/g, "");
    initialCustomLink = "";
  }

  const [linkType, setLinkType] = useState<"custom" | "category">(
    isCategoryLink ? "category" : "custom"
  );
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<string>(initialCategoryId);

  const [form, setForm] = useState<postFormState>({
    small_header: post.small_header ?? "",
    small_header_ar: post.small_header_ar ?? "",
    name: post.name ?? "",
    name_ar: post.name_ar ?? "",
    description: post.description ?? "",
    description_ar: post.description_ar ?? "",
    button_name: post.button_name ?? "",
    button_name_ar: post.button_name_ar ?? "",
    button_link: initialCustomLink,
    image: post.image ?? null,
  });

  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUploadComplete = (url: string) =>
    setForm((prev) => ({ ...prev, image: url }));
  const handleUploadError = (error: Error) => {
    console.error(error);
    setToast({ message: `Upload failed: ${error.message}`, type: "error" });
    setTimeout(() => setToast(null), 3000);
  };
  const handleImageDelete = () =>
    setForm((prev) => ({ ...prev, image: null }));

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
        await editPost({
          postId: post.id.toString(),
          small_header: form.small_header,
          small_header_ar: form.small_header_ar,
          name: form.name,
          name_ar: form.name_ar,
          description: form.description,
          description_ar: form.description_ar,
          button_name: form.button_name,
          button_name_ar: form.button_name_ar,
          button_link: finalButtonLink,
          image: form.image ?? "",
        });

        setToast({ message: "Post updated successfully!", type: "success" });
        setTimeout(() => {
          setToast(null);
          router.replace("/admin/dashboard/posts");
        }, 1200);
      } catch (error) {
        console.error(error);
        setToast({ message: "Failed to update post.", type: "error" });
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
          onClick={() => router.replace("/admin/dashboard/posts")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition mb-3 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Posts
        </button>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Edit Post
          </h1>
          <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md border border-gray-200">
            ID: {post.id}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Update the titles, descriptions, image, and call-to-action button for this section.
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
          {/* Section: Small Header / Kicker */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Header Tagline / Kicker
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Small Header (English)
                </label>
                <input
                  type="text"
                  name="small_header"
                  value={form.small_header}
                  onChange={handleInputChange}
                  placeholder="e.g. WHAT'S NEW"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Small Header (Arabic)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  name="small_header_ar"
                  value={form.small_header_ar}
                  onChange={handleInputChange}
                  placeholder="مثال: ما الجديد"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Main Titles */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Post Titles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Name / Title (English)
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

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Name / Title (Arabic)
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
          </div>

          {/* Section: Descriptions */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Post Descriptions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Description (English)
                </label>
                <textarea
                  name="description"
                  rows={4}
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
                    className="mt-0.5 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-900 block">
                      Custom Page / URL
                    </span>
                    <span className="text-xs text-gray-500 mt-0.5 block">
                      Navigate to an internal path (e.g. <code>/about</code>) or external link.
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition ${
                    linkType === "category"
                      ? "border-purple-600 bg-purple-50/40 ring-1 ring-purple-600/30"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="linkType"
                    value="category"
                    checked={linkType === "category"}
                    onChange={() => setLinkType("category")}
                    className="mt-0.5 text-purple-600 focus:ring-purple-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-900 block">
                      Filter Project Category
                    </span>
                    <span className="text-xs text-gray-500 mt-0.5 block">
                      Navigate user to <code>/projects?category=&quot;ID&quot;</code>.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* Button Link Input OR Category Dropdown */}
            {linkType === "custom" ? (
              <div className="space-y-1.5 mb-5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Button Destination URL
                </label>
                <input
                  type="text"
                  name="button_link"
                  placeholder="e.g. /about or https://example.com"
                  value={form.button_link}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs font-mono"
                  required={linkType === "custom"}
                />
              </div>
            ) : (
              <div className="space-y-1.5 mb-5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Choose Target Project Category
                </label>
                <select
                  value={selectedCategoryId}
                  onChange={(e) => setSelectedCategoryId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 outline-hidden transition shadow-2xs"
                  required={linkType === "category"}
                >
                  <option value="">-- Select a Category --</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({cat.name_ar})
                    </option>
                  ))}
                </select>
                {selectedCategoryId && (
                  <p className="text-xs text-purple-700 bg-purple-50 p-2 rounded border border-purple-100 font-mono mt-1.5">
                    Resulting Link: /projects?category={selectedCategoryId}
                  </p>
                )}
              </div>
            )}

            {/* Button Labels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Button Label (English)
                </label>
                <input
                  type="text"
                  name="button_name"
                  value={form.button_name}
                  onChange={handleInputChange}
                  placeholder="e.g. Read More"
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
                  value={form.button_name_ar}
                  onChange={handleInputChange}
                  placeholder="مثال: اقرأ المزيد"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-hidden transition shadow-2xs"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section: Image */}
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">
              Post Media
            </h2>
            <div className="space-y-2 max-w-md">
              <label className="text-sm font-medium text-gray-700">
                Post Image
              </label>
              <ImageUploader
                endpoint="post"
                initialImageUrl={form.image}
                onUploadComplete={handleUploadComplete}
                onUploadError={handleUploadError}
                onDelete={handleImageDelete}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            className="px-5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium text-sm hover:bg-gray-50 transition cursor-pointer shadow-2xs"
            onClick={() => router.replace("/admin/dashboard/posts")}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 transition cursor-pointer shadow-xs disabled:opacity-50"
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>

      {/* TOAST */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-xl shadow-lg text-white font-medium text-sm transition-all duration-300 ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
