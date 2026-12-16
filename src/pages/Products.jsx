import { useEffect, useMemo, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Leaf,
  PackageCheck,
  ArrowDown,
  SlidersHorizontal,
  Search,
  Truck,
} from "lucide-react";

import SEO from "../components/common/SEO";
import SectionTitle from "../components/ui/SectionTitle";
import ProductCard from "../components/ui/ProductCard";
import { supabase } from "../lib/supabase";

const PRODUCTS_BANNER_IMAGE =
  "https://images.unsplash.com/photo-1645696675546-9c967235ad7b?auto=format&fit=crop&fm=jpg&q=85&w=2400";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryError, setCategoryError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Fetch Products
  const fetchProducts = useCallback(async (isMountedRef) => {
    try {
      const { data, error: fetchError } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      if (isMountedRef.current) {
        const formattedProducts = (data || []).map((product) => ({
          id: product.id,
          name: product.name,
          category: product.category,
          categorySlug: product.category_slug,
          image: product.image,
          description: product.description,
          price: Number(product.price || 0),
          unit: product.unit || "পিস",
          stock: Number(product.stock || 0),
          isActive: product.is_active,
        }));

        setProducts(formattedProducts);
        setError("");
      }
    } catch (fetchError) {
      console.error("Products loading error:", fetchError);

      if (isMountedRef.current) {
        setError("পণ্য লোড করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।");
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  // Fetch Categories directly from categories table
  const fetchCategories = useCallback(async (isMountedRef) => {
    try {
      const { data, error: fetchError } = await supabase
        .from("categories")
        .select("id, name, slug, image, is_active")
        .eq("is_active", true)
        .order("name", { ascending: true });

      if (fetchError) throw fetchError;

      if (isMountedRef.current) {
        const formattedCategories = (data || [])
          .filter((category) => category?.name && category?.slug)
          .map((category) => ({
            id: category.id,
            name: String(category.name).trim(),
            slug: String(category.slug).trim(),
            image: category.image || "",
          }));

        setCategories(formattedCategories);
        setCategoryError("");
      }
    } catch (fetchError) {
      console.error("Categories loading error:", fetchError);

      if (isMountedRef.current) {
        setCategoryError(
          "ক্যাটাগরি লোড করা যায়নি। Supabase categories table ও permission পরীক্ষা করুন।",
        );
      }
    }
  }, []);

  // Supabase Realtime Subscriptions
  useEffect(() => {
    const isMountedRef = { current: true };

    const loadProducts = async () => {
      await fetchProducts(isMountedRef);
    };

    const loadCategories = async () => {
      await fetchCategories(isMountedRef);
    };

    loadProducts();
    loadCategories();

    const productsChannel = supabase
      .channel("public-products-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "products",
        },
        loadProducts,
      )
      .subscribe();

    const categoriesChannel = supabase
      .channel("public-categories-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "categories",
        },
        loadCategories,
      )
      .subscribe();

    return () => {
      isMountedRef.current = false;
      supabase.removeChannel(productsChannel);
      supabase.removeChannel(categoriesChannel);
    };
  }, [fetchProducts, fetchCategories, reloadKey]);

  // Categories come from categories table
  const visibleCategories = useMemo(
    () => [{ name: "সব পণ্য", slug: "all" }, ...categories],
    [categories],
  );

  // Filter Products
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;

    return products.filter(
      (product) => product.categorySlug === selectedCategory,
    );
  }, [products, selectedCategory]);

  const selectedCategoryName =
    visibleCategories.find((category) => category.slug === selectedCategory)
      ?.name || "সব পণ্য";

  // Retry
  const handleRetry = () => {
    setError("");
    setLoading(true);
    setReloadKey((previous) => previous + 1);
  };

  // Scroll to Products
  const scrollToProducts = () => {
    document
      .getElementById("products-list")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <SEO
        title="আমাদের পণ্যসমূহ | Trust Mart"
        description="Trust Mart-এর পণ্যসমূহ দেখুন। বিশুদ্ধ মধু, কালোজিরা এবং অন্যান্য মানসম্মত পণ্য সম্পর্কে বিস্তারিত জানুন ও অর্ডার করতে যোগাযোগ করুন।"
        path="/products"
      />

      {/* PREMIUM PRODUCTS HERO BANNER */}
      <section className="relative isolate flex min-h-[570px] items-center overflow-hidden bg-[#0b2d1c] sm:min-h-[640px] lg:min-h-[700px]">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2,
            ease: "easeOut",
          }}
          className="absolute inset-0 z-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${PRODUCTS_BANNER_IMAGE}")`,
            }}
            role="img"
            aria-label="প্রাকৃতিক মধুর সুন্দর দৃশ্য"
          />
        </motion.div>

        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#062516]/95 via-[#0b3520]/80 to-[#103b25]/40" />

        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#082719]/80 via-transparent to-[#082719]/20" />

        {/* Golden Light Animation */}
        <motion.div
          animate={{
            opacity: [0.12, 0.3, 0.12],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute right-[8%] top-[10%] z-[1] h-72 w-72 rounded-full bg-[#efc66f]/20 blur-[100px]"
        />

        {/* Animated Decorative Circles */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 55,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute -right-36 top-10 z-[1] h-[450px] w-[450px] rounded-full border border-[#efc66f]/20 sm:h-[650px] sm:w-[650px]"
        >
          <div className="absolute left-20 top-16 h-4 w-4 rounded-full bg-[#efc66f] shadow-[0_0_25px_#efc66f]" />
        </motion.div>

        <div className="pointer-events-none absolute -right-20 top-24 z-[1] h-[340px] w-[340px] rounded-full border border-white/10 sm:h-[490px] sm:w-[490px]" />

        {/* Floating Leaves */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 12, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute right-[12%] top-[18%] z-[2] hidden text-[#d3b65d]/60 lg:block"
        >
          <Leaf size={52} />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 18, 0],
            rotate: [0, -15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute bottom-[22%] right-[42%] z-[2] hidden text-[#efc66f]/50 lg:block"
        >
          <Leaf size={35} />
        </motion.div>

        {/* Hero Content */}
        <div className="container relative z-10 mx-auto px-5 py-24 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="max-w-3xl"
          >
            {/* Brand Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#efc66f]/50 bg-[#efc66f]/10 px-5 py-3 shadow-lg shadow-black/10 backdrop-blur-xl"
            >
              <Sparkles size={18} className="text-[#efc66f]" />

              <span className="text-xs font-extrabold tracking-[1.5px] text-[#f8e7bd] sm:text-sm">
                TRUST MART · OUR COLLECTION
              </span>
            </motion.div>

            {/* Heading */}
            <h1 className="text-4xl font-black leading-[1.25] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              আপনার পছন্দের
              <motion.span
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.55,
                }}
                className="mt-2 block bg-gradient-to-r from-[#ffe5a0] via-[#efc66f] to-[#dcae4d] bg-clip-text text-transparent"
              >
                পণ্যসমূহ
              </motion.span>
            </h1>

            {/* Gold Accent */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 110 }}
              transition={{
                duration: 1,
                delay: 0.9,
              }}
              className="mt-5 h-1.5 rounded-full bg-gradient-to-r from-[#efc66f] to-transparent"
            />

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/90 sm:text-lg sm:leading-9">
              প্রকৃতির বিশুদ্ধতা, যত্ন এবং মানের সমন্বয়ে সাজানো আমাদের পণ্য
              সংগ্রহ। আপনার প্রয়োজনীয় পণ্যটি বেছে নিন Trust Mart-এর সঙ্গে।
            </p>

            {/* Trust Features */}
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4">
              {[
                {
                  icon: ShieldCheck,
                  label: "মানসম্মত পণ্য",
                },
                {
                  icon: Leaf,
                  label: "প্রাকৃতিক সংগ্রহ",
                },
                {
                  icon: Truck,
                  label: "যত্নসহকারে ডেলিভারি",
                },
              ].map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.8 + index * 0.15,
                    }}
                    className="flex items-center gap-2.5 text-sm font-semibold text-white/90"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efc66f]/40 bg-[#efc66f]/10 text-[#efc66f]">
                      <Icon size={17} />
                    </span>

                    {feature.label}
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Button */}
            <motion.button
              type="button"
              onClick={scrollToProducts}
              whileHover={{
                y: -4,
                scale: 1.03,
              }}
              whileTap={{ scale: 0.96 }}
              className="group relative mt-10 inline-flex items-center gap-4 overflow-hidden rounded-full bg-gradient-to-r from-[#f7d77e] via-[#efc66f] to-[#dcae4d] px-8 py-4 text-base font-extrabold text-[#173f2b] shadow-[0_10px_35px_rgba(239,198,111,0.25)] transition-all duration-300 hover:shadow-[0_12px_45px_rgba(239,198,111,0.45)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-700 group-hover:translate-x-full" />

              <span className="relative">পণ্য দেখুন</span>

              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#173f2b] text-[#efc66f] transition-transform duration-300 group-hover:translate-y-1">
                <ArrowDown size={17} />
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Border */}
        <div className="absolute bottom-0 left-0 z-[3] h-2 w-full bg-gradient-to-r from-[#173f2b] via-[#efc66f] to-[#173f2b]" />
      </section>

      {/* PRODUCTS SECTION */}
      <section
        id="products-list"
        className="relative overflow-hidden bg-[#f7f7f0] py-20 lg:py-28"
      >
        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#d6e5d5]/40 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#efc66f]/15 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="TRUST MART COLLECTION"
            title="পছন্দের পণ্য বেছে নিন"
            description="আমাদের সংগ্রহ থেকে আপনার প্রয়োজনীয় পণ্যটি খুঁজে নিন। প্রতিটি পণ্যের বিস্তারিত জানতে পণ্যের কার্ডে ক্লিক করুন।"
          />

          {/* Product Summary */}
          {!loading && !error && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {[
                {
                  icon: ShoppingBag,
                  title: "মোট পণ্য",
                  value: products.length,
                  color: "bg-[#173f2b]/10 text-[#173f2b]",
                },
                {
                  icon: SlidersHorizontal,
                  title: "ক্যাটাগরি",
                  value: categories.length,
                  color: "bg-[#efc66f]/20 text-[#a77b27]",
                },
                {
                  icon: PackageCheck,
                  title: "প্রদর্শিত পণ্য",
                  value: filteredProducts.length,
                  color: "bg-[#173f2b]/10 text-[#173f2b]",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -5 }}
                    className="group flex items-center gap-4 rounded-2xl border border-[#e5e8df] bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#efc66f]/60 hover:shadow-xl hover:shadow-[#173f2b]/5"
                  >
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${item.color} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon size={25} />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {item.title}
                      </p>

                      <p className="mt-1 text-3xl font-black text-[#173f2b]">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Loading State */}
          {loading && (
            <div
              className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-[#e6e9df] bg-white"
              role="status"
              aria-live="polite"
            >
              <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#173f2b]/10 border-t-[#173f2b]" />

                <ShoppingBag size={23} className="text-[#173f2b]" />
              </div>

              <p className="mt-6 text-lg font-bold text-[#173f2b]">
                পণ্য লোড হচ্ছে...
              </p>

              <p className="mt-2 text-sm text-gray-500">
                অনুগ্রহ করে একটু অপেক্ষা করুন।
              </p>
            </div>
          )}

          {/* Product Error State */}
          {!loading && error && (
            <div className="rounded-3xl border border-red-100 bg-white px-5 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                <ShoppingBag size={30} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#173f2b]">
                পণ্য লোড করা সম্ভব হয়নি
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-500">
                {error}
              </p>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#173f2b] px-7 py-3.5 font-bold text-white transition hover:bg-[#245b3b]"
              >
                <RefreshCw size={17} />
                আবার চেষ্টা করুন
              </button>
            </div>
          )}

          {/* Category Loading Warning */}
          {!loading && !error && categoryError && (
            <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
              {categoryError}
            </div>
          )}

          {/* Products Content */}
          {!loading && !error && (
            <>
              {/* Category Filters */}
              {visibleCategories.length > 1 && (
                <div className="mb-10">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#173f2b]">
                        <SlidersHorizontal
                          size={20}
                          className="text-[#b68a35]"
                        />
                        ক্যাটাগরি অনুযায়ী পণ্য
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        আপনার পছন্দের ক্যাটাগরি নির্বাচন করুন
                      </p>
                    </div>

                    {selectedCategory !== "all" && (
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("all")}
                        className="rounded-full border border-[#efc66f]/50 bg-[#efc66f]/10 px-4 py-2 text-sm font-bold text-[#173f2b] transition hover:bg-[#efc66f]/30"
                      >
                        সব পণ্য দেখুন
                      </button>
                    )}
                  </div>

                  <div
                    className="flex gap-3 overflow-x-auto pb-4"
                    aria-label="পণ্যের ক্যাটাগরি নির্বাচন"
                  >
                    {visibleCategories.map((category) => {
                      const isActive = selectedCategory === category.slug;

                      const categoryCount =
                        category.slug === "all"
                          ? products.length
                          : products.filter(
                              (product) =>
                                product.categorySlug === category.slug,
                            ).length;

                      return (
                        <motion.button
                          key={category.slug}
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setSelectedCategory(category.slug)}
                          aria-pressed={isActive}
                          className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition-all duration-300 ${
                            isActive
                              ? "border-[#173f2b] bg-[#173f2b] text-white shadow-lg shadow-[#173f2b]/15"
                              : "border-[#e3e6dc] bg-white text-gray-600 hover:border-[#efc66f] hover:bg-[#fffaf0] hover:text-[#173f2b]"
                          }`}
                        >
                          {category.name}

                          <span
                            className={`rounded-full px-2 py-0.5 text-xs ${
                              isActive
                                ? "bg-[#efc66f] text-[#173f2b]"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {categoryCount}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Selected Category */}
              {products.length > 0 && (
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e6dc] pb-5">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      আপনি দেখছেন
                    </p>

                    <h3 className="mt-1 text-xl font-extrabold text-[#173f2b]">
                      {selectedCategoryName}
                    </h3>
                  </div>

                  <div className="rounded-full border border-[#efc66f]/40 bg-[#efc66f]/15 px-4 py-2 text-sm font-bold text-[#173f2b]">
                    {filteredProducts.length} টি পণ্য
                  </div>
                </div>
              )}

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 xl:gap-8"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{
                          duration: 0.35,
                          delay: Math.min(index * 0.04, 0.2),
                        }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="rounded-3xl border border-[#e6e9df] bg-white px-5 py-16 text-center shadow-sm">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#173f2b]/10 text-[#173f2b]">
                    <Search size={34} />
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold text-[#173f2b]">
                    {products.length === 0
                      ? "এখনো কোনো পণ্য যোগ করা হয়নি"
                      : "এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি"}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {products.length === 0
                      ? "নতুন পণ্য যুক্ত হলে এখানে দেখতে পাবেন।"
                      : "অন্য ক্যাটাগরি নির্বাচন করে পণ্য দেখুন।"}
                  </p>

                  {selectedCategory !== "all" && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("all")}
                      className="mt-7 rounded-full bg-[#173f2b] px-7 py-3 font-bold text-white transition hover:bg-[#245b3b]"
                    >
                      সব পণ্য দেখুন
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Products;
