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
} from "lucide-react";

import SEO from "../components/common/SEO";
import SectionTitle from "../components/ui/SectionTitle";
import ProductCard from "../components/ui/ProductCard";
import { supabase } from "../lib/supabase";

const PRODUCTS_BANNER_IMAGE = "https://kesikler.com.tr/img/cms/slider/bal.png";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Product fetching function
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

  // Initial Fetch and Realtime Subscription
  useEffect(() => {
    const isMountedRef = { current: true };

    const loadProducts = async () => {
      await fetchProducts(isMountedRef);
    };

    loadProducts();

    const channel = supabase
      .channel("public-products-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "products",
        },
        () => {
          loadProducts();
        },
      )
      .subscribe((status) => {
        console.log("Products Realtime status:", status);
      });

    return () => {
      isMountedRef.current = false;
      supabase.removeChannel(channel);
    };
  }, [fetchProducts, reloadKey]);

  // Dynamic Categories
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Map(
        products
          .filter((product) => product.category && product.categorySlug)
          .map((product) => [
            product.categorySlug,
            {
              name: product.category,
              slug: product.categorySlug,
            },
          ]),
      ).values(),
    ];

    return [{ name: "সব পণ্য", slug: "all" }, ...uniqueCategories];
  }, [products]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;

    return products.filter(
      (product) => product.categorySlug === selectedCategory,
    );
  }, [products, selectedCategory]);

  const selectedCategoryName =
    categories.find((category) => category.slug === selectedCategory)?.name ||
    "সব পণ্য";

  // Retry Handler
  const handleRetry = () => {
    setError("");
    setLoading(true);
    setReloadKey((previous) => previous + 1);
  };

  // Scroll Handler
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

      {/* Premium Products Hero */}
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#102e20] sm:min-h-[580px] lg:min-h-[650px]">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: `url("${PRODUCTS_BANNER_IMAGE}")`,
          }}
          role="img"
          aria-label="প্রাকৃতিক মধু ও ফুলের দৃশ্য"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#092819]/95 via-[#123b27]/85 to-[#123b27]/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b2a1b]/75 via-transparent to-black/10" />

        <div
          className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full border border-[#efc66f]/20 sm:h-[460px] sm:w-[460px]"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -right-16 top-24 h-52 w-52 rounded-full border border-white/10 sm:h-[330px] sm:w-[330px]"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute bottom-10 left-10 h-32 w-32 rounded-full bg-[#efc66f]/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-5 py-24 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#efc66f]/40 bg-white/10 px-5 py-2.5 text-[#f8e5b2] shadow-lg backdrop-blur-md">
              <Sparkles size={17} />
              <span className="text-xs font-bold tracking-wide sm:text-sm">
                TRUST MART · OUR COLLECTION
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.2] text-white sm:text-5xl md:text-6xl lg:text-7xl">
              আপনার পছন্দের
              <span className="mt-2 block text-[#efc66f]">পণ্যসমূহ</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/85 sm:text-lg sm:leading-9">
              প্রকৃতির বিশুদ্ধতা, যত্ন এবং মানের সমন্বয়ে সাজানো আমাদের পণ্য
              সংগ্রহ। আপনার প্রয়োজনীয় পণ্যটি বেছে নিন Trust Mart-এর সঙ্গে।
            </p>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-sm font-medium text-white/90">
              <div className="flex items-center gap-2">
                <ShieldCheck size={19} className="text-[#efc66f]" />
                মানসম্মত পণ্য
              </div>

              <div className="flex items-center gap-2">
                <Leaf size={19} className="text-[#efc66f]" />
                প্রাকৃতিক সংগ্রহ
              </div>

              <div className="flex items-center gap-2">
                <PackageCheck size={19} className="text-[#efc66f]" />
                যত্নসহকারে ডেলিভারি
              </div>
            </div>

            <motion.button
              type="button"
              onClick={scrollToProducts}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#efc66f] px-7 py-4 text-sm font-extrabold text-[#173f2b] shadow-xl shadow-black/20 transition hover:bg-white sm:text-base"
            >
              পণ্য দেখুন
              <ArrowDown size={19} />
            </motion.button>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#173f2b] via-[#efc66f] to-[#173f2b]" />
      </section>

      {/* Products Section */}
      <section
        id="products-list"
        className="relative overflow-hidden bg-[#f7f7f0] py-20 lg:py-28"
      >
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#d6e5d5]/30 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#efc66f]/10 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="TRUST MART COLLECTION"
            title="পছন্দের পণ্য বেছে নিন"
            description="আমাদের সংগ্রহ থেকে আপনার প্রয়োজনীয় পণ্যটি খুঁজে নিন। প্রতিটি পণ্যের বিস্তারিত জানতে পণ্যের কার্ডে ক্লিক করুন।"
          />

          {/* Product Summary */}
          {!loading && !error && (
            <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-4 rounded-2xl border border-[#e6e9df] bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#173f2b]/10 text-[#173f2b]">
                  <ShoppingBag size={23} />
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500">মোট পণ্য</p>
                  <p className="mt-1 text-2xl font-extrabold text-[#173f2b]">
                    {products.length}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#e6e9df] bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#efc66f]/20 text-[#a77b27]">
                  <SlidersHorizontal size={23} />
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500">ক্যাটাগরি</p>
                  <p className="mt-1 text-2xl font-extrabold text-[#173f2b]">
                    {Math.max(0, categories.length - 1)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-[#e6e9df] bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#173f2b]/10 text-[#173f2b]">
                  <PackageCheck size={23} />
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500">
                    প্রদর্শিত পণ্য
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-[#173f2b]">
                    {filteredProducts.length}
                  </p>
                </div>
              </div>
            </div>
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

          {/* Error State */}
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

          {/* Products Content */}
          {!loading && !error && (
            <>
              {products.length > 0 && (
                <div className="mb-10">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#173f2b]">
                        <SlidersHorizontal
                          size={19}
                          className="text-[#b68a35]"
                        />
                        ক্যাটাগরি অনুযায়ী পণ্য
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        আপনার পছন্দের ক্যাটাগরি নির্বাচন করুন
                      </p>
                    </div>

                    {selectedCategory !== "all" && (
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("all")}
                        className="text-sm font-bold text-[#a77b27] transition hover:text-[#173f2b]"
                      >
                        সব পণ্য দেখুন
                      </button>
                    )}
                  </div>

                  <div
                    className="flex gap-3 overflow-x-auto pb-4"
                    aria-label="পণ্যের ক্যাটাগরি নির্বাচন"
                  >
                    {categories.map((category) => {
                      const isActive = selectedCategory === category.slug;

                      const categoryCount =
                        category.slug === "all"
                          ? products.length
                          : products.filter(
                              (product) =>
                                product.categorySlug === category.slug,
                            ).length;

                      return (
                        <button
                          key={category.slug}
                          type="button"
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
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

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
