import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  Package,
  RefreshCw,
  LoaderCircle,
  ImagePlus,
  CheckCircle,
  AlertCircle,
  Tags,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const STORAGE_BUCKET = "products";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const getStoragePathFromPublicUrl = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== "string") return null;

  try {
    const url = new URL(imageUrl);

    if (!["http:", "https:"].includes(url.protocol)) return null;

    const marker = `/storage/v1/object/public/${STORAGE_BUCKET}/`;
    const markerIndex = url.pathname.indexOf(marker);

    if (markerIndex === -1) return null;

    const path = decodeURIComponent(
      url.pathname.slice(markerIndex + marker.length),
    );

    if (
      !path ||
      path.includes("/") ||
      path.includes("\\") ||
      path === "." ||
      path === ".." ||
      !/^[a-zA-Z0-9_-]+\.[a-zA-Z0-9]+$/.test(path)
    ) {
      return null;
    }

    return path;
  } catch {
    return null;
  }
};

const INITIAL_FORM = {
  name: "",
  category: "",
  category_slug: "",
  image: "",
  description: "",
  price: "",
  unit: "কেজি",
  stock: "0",
  is_active: true,
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryError, setCategoryError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [selectedImageFile, setSelectedImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch products
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error: fetchError } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: false });

      if (fetchError) throw fetchError;

      setProducts(data || []);
    } catch (err) {
      console.error("Products loading failed:", err);
      setError(err.message || "পণ্য লোড করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    setCategoriesLoading(true);
    setCategoryError("");

    try {
      const { data, error: fetchError } = await supabase
        .from("categories")
        .select("*")
        .order("name", { ascending: true });

      if (fetchError) throw fetchError;

      const validCategories = (data || [])
        .filter((category) => category?.name && category?.slug)
        .map((category) => ({
          ...category,
          name: String(category.name).trim(),
          slug: String(category.slug).trim(),
          is_active: category.is_active ?? true,
        }));

      setCategories(validCategories);
    } catch (err) {
      console.error("Categories loading failed:", err);
      setCategories([]);
      setCategoryError(
        err.message ||
          "ক্যাটাগরি লোড করা যায়নি। Supabase permission ও categories table পরীক্ষা করুন।",
      );
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  // Initial loading
  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (!active) return;

      fetchProducts();
      fetchCategories();
    });

    return () => {
      active = false;
    };
  }, [fetchProducts, fetchCategories]);

  // Release temporary preview URL
  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  // Handle image selection
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("শুধু Image File নির্বাচন করুন।");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("ছবির সাইজ সর্বোচ্চ 5 MB হতে পারবে।");
      event.target.value = "";
      return;
    }

    setSelectedImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    setError("");
    setSuccess("");
  };

  // Clear selected image
  const clearSelectedImage = () => {
    setSelectedImageFile(null);
    setImagePreviewUrl("");
  };

  // Handle form inputs
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Category selection
  const handleCategoryChange = (event) => {
    const selectedSlug = event.target.value;

    const selectedCategory = categories.find(
      (category) =>
        String(category.slug).trim() === String(selectedSlug).trim(),
    );

    setForm((previous) => ({
      ...previous,
      category: selectedCategory?.name || "",
      category_slug: selectedCategory?.slug || "",
    }));
  };

  // Open add form
  const openAddForm = () => {
    if (saving || deletingId !== null) return;

    setEditingId(null);
    setForm(INITIAL_FORM);
    clearSelectedImage();
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Open edit form
  const openEditForm = (product) => {
    if (saving || deletingId !== null) return;

    setEditingId(product.id);

    setForm({
      name: product.name || "",
      category: product.category || "",
      category_slug: product.category_slug || "",
      image: product.image || "",
      description: product.description || "",
      price: String(product.price ?? ""),
      unit: product.unit || "কেজি",
      stock: String(product.stock ?? 0),
      is_active: product.is_active ?? true,
    });

    clearSelectedImage();
    setError("");
    setSuccess("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Close form
  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    setEditingId(null);
    setForm(INITIAL_FORM);
    clearSelectedImage();
  };

  // Save product
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (saving) return;

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!form.name.trim()) {
      setError("পণ্যের নাম লিখুন।");
      return;
    }

    if (!form.category.trim() || !form.category_slug.trim()) {
      setError("একটি Category নির্বাচন করুন।");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setError("সঠিক পণ্যের দাম লিখুন।");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock অবশ্যই শূন্য অথবা ধনাত্মক পূর্ণসংখ্যা হতে হবে।");
      return;
    }

    const oldProduct =
      editingId !== null
        ? products.find((product) => product.id === editingId)
        : null;

    const oldImageUrl = oldProduct?.image || null;
    const oldImagePath = getStoragePathFromPublicUrl(oldImageUrl);

    let uploadedImagePath = null;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      let imageUrl = form.image.trim() || null;

      // Upload selected image
      if (selectedImageFile) {
        const extension =
          selectedImageFile.name.split(".").pop()?.toLowerCase() || "jpg";

        const safeExtension = /^[a-z0-9]+$/.test(extension) ? extension : "jpg";

        const uniqueName =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

        uploadedImagePath = `${Date.now()}-${uniqueName}.${safeExtension}`;

        const { error: uploadError } = await supabase.storage
          .from(STORAGE_BUCKET)
          .upload(uploadedImagePath, selectedImageFile, {
            cacheControl: "3600",
            upsert: false,
            contentType: selectedImageFile.type,
          });

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from(STORAGE_BUCKET)
          .getPublicUrl(uploadedImagePath);

        imageUrl = publicUrlData.publicUrl;
      }

      const productData = {
        name: form.name.trim(),
        category: form.category.trim(),
        category_slug: form.category_slug.trim(),
        image: imageUrl,
        description: form.description.trim(),
        price,
        unit: form.unit.trim() || "পিস",
        stock,
        is_active: form.is_active,
        updated_at: new Date().toISOString(),
      };

      if (editingId !== null) {
        const { data, error: updateError } = await supabase
          .from("products")
          .update(productData)
          .eq("id", editingId)
          .select()
          .maybeSingle();

        if (updateError) throw updateError;

        if (!data) {
          throw new Error("পণ্য Update হয়নি। Admin Permission যাচাই করুন।");
        }

        setProducts((previous) =>
          previous.map((product) =>
            product.id === editingId ? data : product,
          ),
        );

        // Delete only the previous managed product image
        if (
          oldImagePath &&
          oldImageUrl !== imageUrl &&
          oldImagePath !== uploadedImagePath
        ) {
          const { error: oldImageDeleteError } = await supabase.storage
            .from(STORAGE_BUCKET)
            .remove([oldImagePath]);

          if (oldImageDeleteError) {
            console.error(
              "Old product image cleanup failed:",
              oldImageDeleteError,
            );

            setSuccess(
              "পণ্য Update হয়েছে, তবে পুরোনো ছবিটি Storage থেকে Delete করা যায়নি।",
            );
          } else {
            setSuccess("পণ্য সফলভাবে Update হয়েছে।");
          }
        } else {
          setSuccess("পণ্য সফলভাবে Update হয়েছে।");
        }
      } else {
        const { data, error: insertError } = await supabase
          .from("products")
          .insert(productData)
          .select()
          .single();

        if (insertError) throw insertError;

        setProducts((previous) => [data, ...previous]);
        setSuccess("নতুন পণ্য সফলভাবে যোগ হয়েছে।");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(INITIAL_FORM);
      clearSelectedImage();
    } catch (err) {
      // Remove newly uploaded image if database save fails
      if (uploadedImagePath) {
        const { error: cleanupError } = await supabase.storage
          .from(STORAGE_BUCKET)
          .remove([uploadedImagePath]);

        if (cleanupError) {
          console.error("Uploaded image cleanup failed:", cleanupError);
        }
      }

      console.error("Product saving failed:", err);
      setError(err.message || "পণ্য সংরক্ষণ করা যায়নি।");
    } finally {
      setSaving(false);
    }
  };

  // Delete product and its managed Storage image
  const handleDelete = async (product) => {
    if (saving || deletingId !== null) return;

    const confirmed = window.confirm(
      `"${product.name}" পণ্যটি Delete করতে চান?`,
    );

    if (!confirmed) return;

    setDeletingId(product.id);
    setError("");
    setSuccess("");

    try {
      const { error: deleteError } = await supabase
        .from("products")
        .delete()
        .eq("id", product.id);

      if (deleteError) throw deleteError;

      setProducts((previous) =>
        previous.filter((item) => item.id !== product.id),
      );

      const imagePath = getStoragePathFromPublicUrl(product.image);

      if (imagePath) {
        const { error: imageDeleteError } = await supabase.storage
          .from(STORAGE_BUCKET)
          .remove([imagePath]);

        if (imageDeleteError) {
          console.error("Product image deletion failed:", imageDeleteError);

          setSuccess(
            "পণ্য Delete হয়েছে, তবে ছবিটি Storage থেকে Delete করা যায়নি।",
          );

          return;
        }
      }

      setSuccess("পণ্য সফলভাবে Delete হয়েছে।");
    } catch (err) {
      console.error("Product deletion failed:", err);
      setError(err.message || "পণ্য Delete করা যায়নি।");
    } finally {
      setDeletingId(null);
    }
  };

  // Search products
  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return products;

    return products.filter(
      (product) =>
        product.name?.toLowerCase().includes(keyword) ||
        product.category?.toLowerCase().includes(keyword) ||
        product.category_slug?.toLowerCase().includes(keyword),
    );
  }, [products, search]);

  const activeProducts = products.filter((product) => product.is_active).length;

  const inactiveProducts = products.length - activeProducts;

  // Current selected category
  const selectedCategoryExists = categories.some(
    (category) =>
      String(category.slug).trim() === String(form.category_slug).trim(),
  );

  return (
    <div className="min-h-screen min-w-0 bg-gray-100">
      {/* Header */}
      <header className="bg-green-800 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-3 py-4 sm:gap-4 sm:px-4 sm:py-5 lg:px-6">
          <div className="min-w-0">
            <h1 className="text-lg font-bold sm:text-xl">Trust Mart Admin</h1>
            <p className="text-xs text-green-100">Product Management</p>
          </div>

          <Link
            to="/admin"
            className="flex shrink-0 items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-medium text-green-800 transition hover:bg-green-50 sm:px-4 sm:text-sm"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl min-w-0 px-3 py-5 sm:px-4 sm:py-8 lg:px-6">
        {/* Page Heading */}
        <div className="mb-7 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Product Management
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              আপনার সব পণ্য এখান থেকে পরিচালনা করুন।
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            disabled={saving || deletingId !== null}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Plus size={18} />
            Add New Product
          </button>
        </div>

        {/* Notifications */}
        {error && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p className="break-words">{error}</p>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="mb-5 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700 sm:p-4"
          >
            <CheckCircle size={18} className="mt-0.5 shrink-0" />
            <p className="break-words">{success}</p>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Total Products</p>
              <Package className="text-blue-600" />
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
              {products.length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Active Products</p>
              <CheckCircle className="text-green-600" />
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
              {activeProducts}
            </p>
          </div>

          <div className="rounded-xl bg-white p-4 shadow-sm sm:col-span-2 sm:p-5 lg:col-span-1">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Inactive Products</p>
              <Package className="text-orange-500" />
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
              {inactiveProducts}
            </p>
          </div>
        </div>

        {/* Product Form */}
        {showForm && (
          <section className="mb-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-4 sm:px-5">
              <div className="min-w-0">
                <h3 className="font-bold text-gray-900">
                  {editingId !== null ? "Edit Product" : "Add New Product"}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  পণ্যের প্রয়োজনীয় তথ্য পূরণ করুন।
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                aria-label="Close form"
                className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
                {/* Product Name */}
                <div className="min-w-0">
                  <label
                    htmlFor="product-name"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Product Name *
                  </label>
                  <input
                    id="product-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    disabled={saving}
                    placeholder="যেমন: কালোজিরার মধু"
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  />
                </div>

                {/* Dynamic Category Dropdown */}
                <div className="min-w-0">
                  <label
                    htmlFor="product-category"
                    className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700"
                  >
                    <Tags size={16} />
                    Select Category *
                  </label>

                  <select
                    id="product-category"
                    value={form.category_slug}
                    onChange={handleCategoryChange}
                    required
                    disabled={categoriesLoading || saving}
                    className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:cursor-not-allowed disabled:bg-gray-100"
                  >
                    <option value="">
                      {categoriesLoading
                        ? "ক্যাটাগরি লোড হচ্ছে..."
                        : "ক্যাটাগরি নির্বাচন করুন"}
                    </option>

                    {categories.map((category) => (
                      <option key={category.id} value={category.slug}>
                        {category.name}
                        {!category.is_active ? " (Inactive)" : ""}
                      </option>
                    ))}
                  </select>

                  {!categoriesLoading && categoryError && (
                    <div className="mt-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                      <p className="font-semibold">ক্যাটাগরি লোড করা যায়নি</p>
                      <p className="mt-1 break-words">{categoryError}</p>
                      <button
                        type="button"
                        onClick={fetchCategories}
                        disabled={saving}
                        className="mt-2 font-semibold underline disabled:opacity-50"
                      >
                        আবার চেষ্টা করুন
                      </button>
                    </div>
                  )}

                  {!categoriesLoading &&
                    !categoryError &&
                    categories.length === 0 && (
                      <p className="mt-2 text-xs text-red-600">
                        কোনো Category পাওয়া যায়নি। আগে Categories Panel থেকে
                        Category তৈরি করুন।
                      </p>
                    )}

                  {form.category_slug && selectedCategoryExists && (
                    <p className="mt-2 break-words text-xs text-green-700">
                      Selected: {form.category} / {form.category_slug}
                    </p>
                  )}

                  {!categoriesLoading &&
                    !categoryError &&
                    form.category_slug &&
                    !selectedCategoryExists && (
                      <div className="mt-2 rounded-lg bg-orange-50 p-3 text-xs text-orange-700">
                        এই পণ্যের আগের ক্যাটাগরিটি বর্তমানে Categories তালিকায়
                        নেই। নতুন ক্যাটাগরি নির্বাচন করুন।
                      </div>
                    )}

                  <Link
                    to="/admin/categories"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-green-700 hover:underline"
                  >
                    <Plus size={13} />
                    Manage Categories
                  </Link>
                </div>

                {/* Price */}
                <div className="min-w-0">
                  <label
                    htmlFor="product-price"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Price (৳) *
                  </label>
                  <input
                    id="product-price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    required
                    disabled={saving}
                    placeholder="যেমন: 1000"
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  />
                </div>

                {/* Unit */}
                <div className="min-w-0">
                  <label
                    htmlFor="product-unit"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Unit
                  </label>
                  <input
                    id="product-unit"
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    disabled={saving}
                    placeholder="কেজি / পিস / লিটার"
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  />
                </div>

                {/* Stock */}
                <div className="min-w-0">
                  <label
                    htmlFor="product-stock"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Stock Quantity
                  </label>
                  <input
                    id="product-stock"
                    name="stock"
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={handleChange}
                    disabled={saving}
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  />
                </div>

                {/* Product Image Upload */}
                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="product-image-file"
                    className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700"
                  >
                    <ImagePlus size={16} />
                    Product Image Upload
                  </label>

                  <input
                    id="product-image-file"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={saving}
                    className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm file:mr-2 file:rounded-md file:border-0 file:bg-green-50 file:px-3 file:py-2 file:font-semibold file:text-green-700 hover:file:bg-green-100 sm:px-4"
                  />

                  <p className="mt-2 text-xs text-gray-500">
                    JPG, PNG, WEBP ইত্যাদি Image File দিন। সর্বোচ্চ সাইজ 5 MB।
                  </p>

                  {selectedImageFile && (
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-green-700">
                      <CheckCircle size={14} />
                      <span className="min-w-0 break-all">
                        {selectedImageFile.name}
                      </span>
                      <button
                        type="button"
                        onClick={clearSelectedImage}
                        disabled={saving}
                        className="shrink-0 font-semibold underline disabled:opacity-50"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  <div className="mt-4">
                    <p className="mb-2 text-xs font-medium text-gray-500">
                      Image Preview
                    </p>

                    {imagePreviewUrl || form.image ? (
                      <img
                        key={imagePreviewUrl || form.image}
                        src={imagePreviewUrl || form.image}
                        alt="Product preview"
                        className="h-32 w-32 max-w-full rounded-lg border border-gray-200 bg-gray-50 object-cover"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex h-32 w-32 max-w-full items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 text-xs text-gray-400">
                        No image selected
                      </div>
                    )}
                  </div>

                  <details className="mt-4">
                    <summary className="cursor-pointer text-xs font-medium text-gray-600">
                      অথবা Image URL ব্যবহার করুন
                    </summary>
                    <input
                      id="product-image"
                      name="image"
                      type="text"
                      value={form.image}
                      onChange={handleChange}
                      disabled={saving || Boolean(selectedImageFile)}
                      placeholder="/images/honey/kalozira.png অথবা https://..."
                      className="mt-2 w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                    />
                  </details>
                </div>

                {/* Description */}
                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="product-description"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Product Description
                  </label>
                  <textarea
                    id="product-description"
                    name="description"
                    rows={4}
                    value={form.description}
                    onChange={handleChange}
                    disabled={saving}
                    placeholder="পণ্যের বিস্তারিত বিবরণ লিখুন..."
                    className="w-full min-w-0 resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                  />
                </div>

                {/* Active Status */}
                <div className="min-w-0 md:col-span-2">
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-gray-50 p-4">
                    <input
                      type="checkbox"
                      name="is_active"
                      checked={form.is_active}
                      onChange={handleChange}
                      disabled={saving}
                      className="h-4 w-4 shrink-0 accent-green-700"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Product Active রাখুন
                    </span>
                  </label>
                </div>
              </div>

              {/* Form Actions */}
              <div className="mt-6 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="w-full rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 sm:w-auto"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {saving ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}

                  {saving
                    ? "Saving..."
                    : editingId !== null
                      ? "Update Product"
                      : "Save Product"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Search and Refresh */}
        <div className="mb-5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full min-w-0 sm:max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="পণ্যের নাম বা Category দিয়ে খুঁজুন..."
              aria-label="Search products"
              className="w-full min-w-0 rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-green-600"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              fetchProducts();
              fetchCategories();
            }}
            disabled={
              loading || categoriesLoading || saving || deletingId !== null
            }
            className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 sm:w-auto"
          >
            <RefreshCw
              size={16}
              className={loading || categoriesLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Products List */}
        <div className="min-w-0 overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b border-gray-200 px-4 py-4 sm:px-5">
            <h3 className="font-bold text-gray-900">
              All Products ({filteredProducts.length})
            </h3>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 px-4 py-16 text-sm text-gray-500">
              <LoaderCircle className="animate-spin" />
              Loading products...
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="px-4 py-16 text-center text-gray-500">
              <Package size={38} className="mx-auto mb-3" />
              <p>কোনো Product পাওয়া যায়নি।</p>
            </div>
          ) : (
            <div className="w-full overflow-x-auto overscroll-x-contain">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-5 py-4">Product</th>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Stock</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="align-middle transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Package className="text-gray-400" />
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="break-words font-semibold text-gray-900">
                              {product.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              ID: {product.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {product.category}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {product.category_slug}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                        ৳{Number(product.price || 0).toLocaleString("en-BD")}
                        <span className="ml-1 text-xs font-normal text-gray-500">
                          / {product.unit}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {product.stock ?? 0}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            product.is_active
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {product.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditForm(product)}
                            disabled={saving || deletingId !== null}
                            aria-label={`Edit ${product.name}`}
                            className="rounded-lg bg-blue-50 p-2 text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(product)}
                            disabled={deletingId !== null || saving}
                            aria-label={`Delete ${product.name}`}
                            className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                          >
                            {deletingId === product.id ? (
                              <LoaderCircle
                                size={16}
                                className="animate-spin"
                              />
                            ) : (
                              <Trash2 size={16} />
                            )}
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
      </main>
    </div>
  );
};

export default AdminProducts;
