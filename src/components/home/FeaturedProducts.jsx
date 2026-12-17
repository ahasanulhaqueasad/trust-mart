import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

import SectionTitle from "../ui/SectionTitle";
import ProductCard from "../ui/ProductCard";
import products from "../../data/products";

const FeaturedProducts = () => {
  return (
    <section
      className="relative overflow-hidden bg-[#f5f6ef] py-14 sm:py-16 lg:py-28"
      aria-label="Trust Mart-এর নির্বাচিত পণ্যসমূহ"
    >
      {/* Decorative Background */}
      <div
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#d9bd78]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#1d5638]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-9 sm:mb-12 lg:mb-14">
          <SectionTitle
            subtitle="আমাদের পণ্য"
            title="আমাদের নির্বাচিত পণ্যসমূহ"
            description="আপনার প্রয়োজন অনুযায়ী বেছে নিন মানসম্মত পণ্য। প্রতিটি পণ্যে থাকুক বিশ্বাস, যত্ন এবং গুণগত মানের নিশ্চয়তা।"
          />
        </div>

        {/* Product Section Label */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-7">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#173f2b]/10 text-[#173f2b]">
              <Sparkles size={18} aria-hidden="true" />
            </span>

            <div className="min-w-0">
              <h3 className="font-bold text-[#173f2b]">জনপ্রিয় পণ্য</h3>
              <p className="text-xs text-gray-500">আপনার পছন্দের সংগ্রহ</p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-[#d9bd78]/50 bg-white/70 px-3 py-2 text-xs font-semibold text-[#173f2b] sm:px-4">
            {products.length} টি পণ্য
          </span>
        </div>

        {/* Product Cards */}
        {products.length > 0 ? (
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.08, 0.4),
                }}
                className="min-w-0"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d9bd78] bg-white/70 px-4 py-12 text-center sm:rounded-3xl sm:px-6 sm:py-16">
            <p className="text-base font-semibold text-[#173f2b] sm:text-lg">
              বর্তমানে কোনো নির্বাচিত পণ্য পাওয়া যায়নি।
            </p>
            <p className="mt-2 text-sm text-gray-500">
              নতুন পণ্য যুক্ত হলে এখানে দেখা যাবে।
            </p>
          </div>
        )}

        {/* View All Products */}
        <div className="mt-9 text-center sm:mt-12 lg:mt-14">
          <Link
            to="/products"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#173f2b] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#173f2b]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1d5638] hover:shadow-xl sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            aria-label="সব পণ্য দেখুন"
          >
            সব পণ্য দেখুন
            <ArrowRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
