import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Tags,
  Package,
  RefreshCw,
  LoaderCircle,
  CheckCircle,
  AlertCircle,
  FolderOpen,
  Upload,
  ImagePlus,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const STORAGE_BUCKET = "products";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  image: "",
  is_active: true,
};

const createSlug = (value) =>
  value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\u0980-\u09FF-]/g, "")
    .replace(/-+/g, "-");

const getStoragePath = (imageUrl) => {
  if (!imageUrl) return null;

  try {
    const url = new URL(imageUrl);
    const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`;

    if (!url.pathname.includes(marker)) return null;

    return decodeURIComponent(url.pathname.split(marker)[1]);
  } catch {
    return null;
  }
};

const removeStorageImage = async (imageUrl) => {
  const path = getStoragePath(imageUrl);

  if (!path) return;

  const { error } = await supabase.storage.from(STORAGE_BUCKET).remove([path]);

  if (error) {
    console.error("Category image cleanup failed:", error);
  }
};

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [removeCurrentImage, setRemoveCurrentImage] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Temporary preview cleanup
  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // Load categories
  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [
        { data: categoryData, error: categoryError },
        { data: productData, error: productError },
      ] = await Promise.all([
        supabase
          .from("categories")
          .select("*")
          .order("created_at", { ascending: false }),

        supabase.from("products").select("id, category_slug"),
      ]);

      if (categoryError) throw categoryError;
      if (productError) throw productError;

      const counts = {};

      (productData || []).forEach((product) => {
        const slug = product.category_slug;

        if (slug) {
          counts[slug] = (counts[slug] || 0) + 1;
        }
      });

      const formattedCategories = (categoryData || []).map((category) => ({
        ...category,
        productCount: counts[category.slug] || 0,
      }));

      setCategories(formattedCategories);
    } catch (err) {
      console.error("Categories loading failed:", err);
      setError(err.message || "ক্যাটাগরি লোড করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (active) loadCategories();
    });

    return () => {
      active = false;
    };
  }, [loadCategories]);

  // Search
  const filteredCategories = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return categories;

    return categories.filter(
      (category) =>
        category.name?.toLowerCase().includes(keyword) ||
        category.slug?.toLowerCase().includes(keyword),
    );
  }, [categories, search]);

  const activeCount = categories.filter(
    (category) => category.is_active,
  ).length;

  const totalProducts = categories.reduce(
    (total, category) => total + category.productCount,
    0,
  );

  // Reset image selection
  const resetImageSelection = () => {
    setSelectedImage(null);
    setImagePreview("");
    setRemoveCurrentImage(false);
  };

  // Add category modal
  const openAddModal = () => {
    setEditingCategory(null);
    setForm(emptyForm);
    resetImageSelection();
    setMessage("");
    setError("");
    setModalOpen(true);
  };

  // Edit category modal
  const openEditModal = (category) => {
    setEditingCategory(category);

    setForm({
      name: category.name || "",
      slug: category.slug || "",
      description: category.description || "",
      image: category.image || "",
      is_active: category.is_active ?? true,
    });

    setSelectedImage(null);
    setImagePreview(category.image || "");
    setRemoveCurrentImage(false);

    setMessage("");
    setError("");
    setModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setEditingCategory(null);
    setForm(emptyForm);
    resetImageSelection();
    setError("");
  };

  // Category name
  const handleNameChange = (value) => {
    setForm((previous) => ({
      ...previous,
      name: value,
      slug: editingCategory ? previous.slug : createSlug(value),
    }));
  };

  // Select image
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setMessage("");

    if (!file.type.startsWith("image/")) {
      setError("শুধুমাত্র Image File নির্বাচন করুন।");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("ছবির সাইজ সর্বোচ্চ 5 MB হতে পারবে।");
      event.target.value = "";
      return;
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
    setRemoveCurrentImage(false);

    event.target.value = "";
  };

  // Remove selected/current image
  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview("");
    setRemoveCurrentImage(true);

    setForm((previous) => ({
      ...previous,
      image: "",
    }));
  };

  // Upload image to Supabase
  const uploadCategoryImage = async (file) => {
    const originalExtension = file.name.split(".").pop()?.toLowerCase();

    const allowedExtensions = ["jpg", "jpeg", "png", "webp", "gif", "avif"];

    const extension = allowedExtensions.includes(originalExtension)
      ? originalExtension
      : "jpg";

    const uniqueName = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 10)}.${extension}`;

    const filePath = `categories/${uniqueName}`;

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(filePath);

    if (!data?.publicUrl) {
      await supabase.storage.from(STORAGE_BUCKET).remove([filePath]);

      throw new Error("ছবির Public URL পাওয়া যায়নি।");
    }

    return {
      url: data.publicUrl,
      path: filePath,
    };
  };

  // Save category
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMessage("");

    const name = form.name.trim();
    const slug = createSlug(form.slug);

    if (!name || !slug) {
      setError("ক্যাটাগরির নাম ও Slug দিতে হবে।");
      return;
    }

    setSaving(true);

    let uploadedImagePath = null;

    try {
      let finalImage = form.image.trim() || null;

      // Upload new image first
      if (selectedImage) {
        const uploaded = await uploadCategoryImage(selectedImage);

        finalImage = uploaded.url;
        uploadedImagePath = uploaded.path;
      }

      if (removeCurrentImage) {
        finalImage = null;
      }

      const payload = {
        name,
        slug,
        description: form.description.trim() || null,
        image: finalImage,
        is_active: form.is_active,
        updated_at: new Date().toISOString(),
      };

      if (editingCategory) {
        const oldSlug = editingCategory.slug;

        // Update related products
        const { error: productUpdateError } = await supabase
          .from("products")
          .update({
            category: name,
            category_slug: slug,
          })
          .eq("category_slug", oldSlug);

        if (productUpdateError) throw productUpdateError;

        // Update category
        const { error: updateError } = await supabase
          .from("categories")
          .update(payload)
          .eq("id", editingCategory.id);

        if (updateError) {
          throw new Error(
            `ক্যাটাগরি আপডেট হয়নি: ${updateError.message}। পণ্যের তথ্য পরিবর্তিত হয়ে থাকলে আগের Slug দিয়ে পুনরায় মিলিয়ে নিন।`,
          );
        }

        // Remove old image only after successful database update
        if (editingCategory.image && editingCategory.image !== finalImage) {
          await removeStorageImage(editingCategory.image);
        }

        setMessage("ক্যাটাগরি সফলভাবে আপডেট হয়েছে।");
      } else {
        const { error: insertError } = await supabase
          .from("categories")
          .insert(payload);

        if (insertError) throw insertError;

        setMessage("নতুন ক্যাটাগরি সফলভাবে তৈরি হয়েছে।");
      }

      setModalOpen(false);
      setEditingCategory(null);
      setForm(emptyForm);
      resetImageSelection();

      await loadCategories();
    } catch (err) {
      console.error("Category save failed:", err);

      // Rollback newly uploaded image if database save fails
      if (uploadedImagePath) {
        const { error: cleanupError } = await supabase.storage
          .from(STORAGE_BUCKET)
          .remove([uploadedImagePath]);

        if (cleanupError) {
          console.error("Uploaded image cleanup failed:", cleanupError);
        }
      }

      setError(err.message || "ক্যাটাগরি সংরক্ষণ করা যায়নি।");
    } finally {
      setSaving(false);
    }
  };

  // Delete category
  const handleDelete = async (category) => {
    const confirmed = window.confirm(
      category.productCount > 0
        ? `"${category.name}" ক্যাটাগরিতে ${category.productCount}টি পণ্য আছে। আগে পণ্যগুলো অন্য ক্যাটাগরিতে সরান।`
        : `"${category.name}" ক্যাটাগরিটি স্থায়ীভাবে Delete করতে চান?`,
    );

    if (!confirmed || category.productCount > 0) return;

    setError("");
    setMessage("");

    try {
      const { error: deleteError } = await supabase
        .from("categories")
        .delete()
        .eq("id", category.id);

      if (deleteError) throw deleteError;

      // Remove category image after successful deletion
      await removeStorageImage(category.image);

      setMessage("ক্যাটাগরি সফলভাবে Delete হয়েছে।");

      await loadCategories();
    } catch (err) {
      console.error("Category delete failed:", err);
      setError(err.message || "ক্যাটাগরি Delete করা যায়নি।");
    }
  };

  return (
    <div className="min-w-0 space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Categories
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            আপনার স্টোরের সকল পণ্যের ক্যাটাগরি পরিচালনা করুন।
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={loadCategories}
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 sm:w-auto"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123d32] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1b5747] sm:w-auto"
          >
            <Plus size={18} />
            Add Category
          </button>
        </div>
      </div>

      {/* Notifications */}
      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <CheckCircle size={18} />
          {message}

          <button
            type="button"
            onClick={() => setMessage("")}
            className="ml-auto"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {error && !modalOpen && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Statistics */}
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Categories</p>
            <Tags className="text-[#123d32]" size={22} />
          </div>

          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            {categories.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Active Categories</p>
            <CheckCircle className="text-green-600" size={22} />
          </div>

          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            {activeCount}
          </h2>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Products in Categories</p>
            <Package className="text-blue-600" size={22} />
          </div>

          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            {totalProducts}
          </h2>
        </div>
      </div>

      {/* Category List */}
      <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-gray-900">All Categories</h2>
            <p className="mt-1 text-xs text-gray-500">
              মোট {categories.length}টি ক্যাটাগরি
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ক্যাটাগরি খুঁজুন..."
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#123d32]"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-56 items-center justify-center gap-3 text-gray-500">
            <LoaderCircle className="animate-spin" size={22} />
            ক্যাটাগরি লোড হচ্ছে...
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="flex min-h-56 flex-col items-center justify-center px-5 text-center">
            <FolderOpen size={42} className="text-gray-300" />

            <h3 className="mt-3 font-semibold text-gray-700">
              কোনো ক্যাটাগরি পাওয়া যায়নি
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              নতুন ক্যাটাগরি যোগ করুন অথবা Search পরিবর্তন করুন।
            </p>
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Slug</th>
                  <th className="px-5 py-4">Products</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCategories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-green-50 text-[#123d32]">
                          {category.image ? (
                            <img
                              src={category.image}
                              alt={category.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Tags size={19} />
                          )}
                        </div>

                        <div>
                          <p className="font-semibold text-gray-800">
                            {category.name}
                          </p>

                          <p className="mt-0.5 max-w-xs truncate text-xs text-gray-400">
                            {category.description || "কোনো বিবরণ নেই"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-gray-500">{category.slug}</td>

                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-blue-50 px-3 py-1.5 font-semibold text-blue-700">
                        {category.productCount}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          category.is_active
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {category.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(category)}
                          title="Edit Category"
                          className="rounded-lg border border-gray-200 p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(category)}
                          title={
                            category.productCount > 0
                              ? "পণ্য সরানোর আগে Delete করা যাবে না"
                              : "Delete Category"
                          }
                          className="rounded-lg border border-gray-200 p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/50 p-2 sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="my-auto max-h-[calc(100dvh-1rem)] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl sm:max-h-[calc(100dvh-2rem)]">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white p-4 sm:p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingCategory ? "Edit Category" : "Add New Category"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  ক্যাটাগরির তথ্য পূরণ করুন।
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-5">
              {error && (
                <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Category Name */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Category Name *
                </label>

                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(event) => handleNameChange(event.target.value)}
                  placeholder="যেমন: মধু"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#123d32]"
                />
              </div>

              {/* Category Slug */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Category Slug *
                </label>

                <input
                  type="text"
                  required
                  value={form.slug}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      slug: event.target.value,
                    }))
                  }
                  placeholder="যেমন: honey"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#123d32]"
                />

                <p className="mt-1 text-xs text-gray-400">
                  URL ও পণ্য সংযুক্ত করার জন্য ব্যবহৃত হবে।
                </p>
              </div>

              {/* Description */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Description
                </label>

                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      description: event.target.value,
                    }))
                  }
                  placeholder="ক্যাটাগরি সম্পর্কে সংক্ষিপ্ত বিবরণ..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#123d32]"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Category Image
                </label>

                <div className="rounded-xl border-2 border-dashed border-gray-200 p-4">
                  {imagePreview ? (
                    <div className="space-y-3">
                      <div className="relative mx-auto h-36 w-full max-w-xs overflow-hidden rounded-xl bg-gray-50">
                        <img
                          src={imagePreview}
                          alt="Category preview"
                          className="h-full w-full object-cover"
                        />

                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          disabled={saving}
                          title="ছবি সরান"
                          className="absolute right-2 top-2 rounded-full bg-red-600 p-2 text-white shadow hover:bg-red-700"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <p className="text-center text-xs text-gray-500">
                        {selectedImage
                          ? selectedImage.name
                          : "বর্তমান ক্যাটাগরি ছবি"}
                      </p>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer flex-col items-center justify-center py-5 text-center">
                      <ImagePlus size={34} className="text-gray-400" />

                      <span className="mt-3 text-sm font-semibold text-gray-700">
                        ছবি নির্বাচন করুন
                      </span>

                      <span className="mt-1 text-xs text-gray-400">
                        JPG, PNG, WEBP, GIF অথবা AVIF
                      </span>

                      <span className="mt-1 text-xs text-gray-400">
                        সর্বোচ্চ 5 MB
                      </span>

                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                        onChange={handleImageChange}
                        disabled={saving}
                        className="hidden"
                      />
                    </label>
                  )}

                  {imagePreview && (
                    <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                      <Upload size={16} />
                      অন্য ছবি নির্বাচন করুন
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                        onChange={handleImageChange}
                        disabled={saving}
                        className="hidden"
                      />
                    </label>
                  )}

                  {removeCurrentImage && !selectedImage && (
                    <p className="mt-2 text-center text-xs text-amber-600">
                      সংরক্ষণ করলে বর্তমান ছবিটি সরানো হবে।
                    </p>
                  )}
                </div>
              </div>

              {/* Active */}
              <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-gray-50 p-3">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      is_active: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#123d32]"
                />

                <span className="text-sm font-medium text-gray-700">
                  Active Category
                </span>
              </label>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="w-full rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 sm:w-auto"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123d32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1b5747] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {saving ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Upload size={17} />
                  )}

                  {saving
                    ? "Saving..."
                    : editingCategory
                      ? "Update Category"
                      : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
