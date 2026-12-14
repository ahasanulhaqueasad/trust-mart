import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, RefreshCw } from "lucide-react";

import SEO from "../components/common/SEO";
import SectionTitle from "../components/ui/SectionTitle";
import ProductCard from "../components/ui/ProductCard";
import { supabase } from "../lib/supabase";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Fetch products and subscribe to Realtime changes
  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async (showLoading = false) => {
      if (showLoading && isMounted) {
        setLoading(true);
        setError("");
      }

      try {
        const { data, error: fetchError } = await supabase
          .from("products")
          .select("*")
          .eq("is_active", true)
          .order("created_at", { ascending: false });

        if (fetchError) {
          throw fetchError;
        }

        if (isMounted) {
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

        if (isMounted) {
          setError("পণ্য লোড করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    // Initial products loading
    fetchProducts();

    // Listen for database changes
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
          fetchProducts();
        },
      )
      .subscribe((status) => {
        console.log("Products Realtime status:", status);
      });

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [reloadKey]);

  // Create categories dynamically
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Map(
        products.map((product) => [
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

  // Filter products by category
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.categorySlug === selectedCategory);

  return (
    <>
      <SEO
        title="আমাদের পণ্যসমূহ | Trust Mart"
        description="Trust Mart-এর পণ্যসমূহ দেখুন। বিশুদ্ধ মধু, কালোজিরা এবং অন্যান্য মানসম্মত পণ্য সম্পর্কে বিস্তারিত জানুন ও অর্ডার করতে যোগাযোগ করুন।"
        path="/products"
      />

      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#173f2b] py-20 md:py-28">
        <div
          className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#efc66f]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container relative z-10 mx-auto px-4 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ShoppingBag
              size={42}
              className="mx-auto mb-5 text-[#efc66f]"
              aria-hidden="true"
            />

            <h1 className="text-4xl font-bold text-white md:text-5xl">
              আমাদের পণ্যসমূহ
            </h1>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-200">
              আপনার প্রয়োজনীয় পণ্যগুলো দেখুন। বিস্তারিত জানতে আমাদের সঙ্গে
              যোগাযোগ করুন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-[#f5f6ef] py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="আমাদের সংগ্রহ"
            title="পছন্দের পণ্য বেছে নিন"
            description="আমাদের তালিকায় থাকা পণ্যগুলো দেখুন এবং পছন্দের পণ্য সম্পর্কে বিস্তারিত জানতে যোগাযোগ করুন।"
          />

          {/* Loading State */}
          {loading && (
            <div
              className="flex flex-col items-center justify-center py-20"
              role="status"
              aria-live="polite"
            >
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#173f2b]/20 border-t-[#173f2b]" />

              <p className="mt-5 text-gray-600">পণ্য লোড হচ্ছে...</p>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="rounded-2xl bg-white px-5 py-16 text-center shadow-sm">
              <ShoppingBag
                size={45}
                className="mx-auto mb-4 text-red-500"
                aria-hidden="true"
              />

              <h3 className="text-xl font-bold text-[#173f2b]">{error}</h3>

              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  setError("");
                  setReloadKey((previous) => previous + 1);
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#173f2b] px-6 py-3 font-semibold text-white transition hover:bg-[#245b3b]"
              >
                <RefreshCw size={17} />
                আবার চেষ্টা করুন
              </button>
            </div>
          )}

          {/* Products Content */}
          {!loading && !error && (
            <>
              {/* Category Filter */}
              {products.length > 0 && (
                <div
                  className="mb-12 flex flex-wrap justify-center gap-3"
                  aria-label="পণ্যের ক্যাটাগরি নির্বাচন"
                >
                  {categories.map((category) => (
                    <button
                      key={category.slug}
                      type="button"
                      onClick={() => setSelectedCategory(category.slug)}
                      aria-pressed={selectedCategory === category.slug}
                      className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 md:text-base ${
                        selectedCategory === category.slug
                          ? "bg-[#173f2b] text-white shadow-lg"
                          : "bg-white text-gray-600 hover:bg-[#efc66f] hover:text-[#173f2b]"
                      }`}
                    >
                      {category.name}

                      <span className="ml-2 opacity-75">
                        {category.slug === "all"
                          ? products.length
                          : products.filter(
                              (product) =>
                                product.categorySlug === category.slug,
                            ).length}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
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
                          delay: index * 0.05,
                        }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="rounded-2xl bg-white py-16 text-center">
                  <ShoppingBag
                    size={45}
                    className="mx-auto mb-4 text-[#1d5638]"
                    aria-hidden="true"
                  />

                  <h3 className="text-xl font-bold text-[#173f2b]">
                    বর্তমানে কোনো পণ্য পাওয়া যাচ্ছে না
                  </h3>

                  <p className="mt-2 text-gray-500">
                    অনুগ্রহ করে পরে আবার দেখুন।
                  </p>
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
