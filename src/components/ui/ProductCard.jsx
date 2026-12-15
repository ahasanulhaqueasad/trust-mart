import { motion } from "motion/react";
import {
  MessageCircle,
  ArrowUpRight,
  ShoppingCart,
  Check,
  Eye,
  ShieldCheck,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../../context/useCart";

const ProductCard = ({ product }) => {
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => {
      setAdded(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [added]);

  if (!product) return null;

  const { id, name, image, description, price, unit, stock } = product;

  const isOutOfStock = Number(stock) <= 0;

  const orderMessage = `${name} পণ্যটি সম্পর্কে জানতে চাই।`;
  const orderUrl = `https://wa.me/8801838041204?text=${encodeURIComponent(orderMessage)}`;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product);
    setAdded(true);
  };

  return (
    <motion.article
      whileHover={{ y: -7 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-3xl border border-[#e8ebdf] bg-white shadow-[0_5px_25px_rgba(23,63,43,0.06)] transition-all duration-300 hover:border-[#e8cf8a] hover:shadow-[0_15px_40px_rgba(23,63,43,0.13)]"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-[#f5f6ef] sm:h-72">
        <Link
          to={`/products/${id}`}
          aria-label={`${name} বিস্তারিত দেখুন`}
          className="block h-full w-full"
        >
          <img
            src={image || "/images/product-placeholder.png"}
            alt={`${name} - Trust Mart`}
            title={name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#102d20]/35 via-transparent to-transparent opacity-60" />

        {/* Brand Badge */}
        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#173f2b]/90 px-3 py-2 text-xs font-bold text-[#ffe3a0] shadow-lg backdrop-blur-md">
          <ShieldCheck size={14} />
          Trust Mart
        </div>

        {/* Stock Badge */}
        <div
          className={`absolute right-4 top-4 rounded-full px-3 py-2 text-xs font-bold shadow-lg ${
            isOutOfStock
              ? "bg-red-600 text-white"
              : "bg-[#f4cc73] text-[#173f2b]"
          }`}
        >
          {isOutOfStock ? "স্টক শেষ" : "উপলব্ধ"}
        </div>

        {/* Quick View */}
        <Link
          to={`/products/${id}`}
          aria-label={`${name} পণ্যের বিস্তারিত`}
          className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-[#173f2b] opacity-0 shadow-xl transition-all duration-300 hover:bg-[#f4cc73] group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye size={20} />
        </Link>
      </div>

      {/* Product Content */}
      <div className="p-5 sm:p-6">
        {/* Product Name */}
        <Link to={`/products/${id}`}>
          <h3 className="line-clamp-1 text-lg font-extrabold text-[#173f2b] transition-colors hover:text-[#9b742d] sm:text-xl">
            {name}
          </h3>
        </Link>

        {/* Description */}
        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500">
          {description || "এই পণ্য সম্পর্কে বিস্তারিত জানতে যোগাযোগ করুন।"}
        </p>

        {/* Price */}
        <div className="mt-5 flex items-end justify-between gap-3 border-b border-dashed border-gray-200 pb-4">
          <div>
            <p className="mb-1 text-xs font-semibold text-gray-400">
              পণ্যের মূল্য
            </p>

            {price != null ? (
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-[#173f2b]">
                  ৳{Number(price).toLocaleString("bn-BD")}
                </span>

                {unit && (
                  <span className="text-xs font-medium text-gray-500">
                    / {unit}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-sm font-semibold text-gray-500">
                মূল্য জানতে যোগাযোগ করুন
              </span>
            )}
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f8f1df] text-[#9b742d]">
            <Package size={20} />
          </div>
        </div>

        {/* Stock */}
        <p
          className={`mt-4 flex items-center gap-2 text-xs font-semibold ${
            isOutOfStock ? "text-red-600" : "text-green-700"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isOutOfStock ? "bg-red-500" : "bg-green-600"
            }`}
          />
          {isOutOfStock
            ? "বর্তমানে স্টক নেই"
            : `স্টকে আছে: ${Number(stock).toLocaleString("bn-BD")} টি`}
        </p>

        {/* Details Button */}
        <Link
          to={`/products/${id}`}
          aria-label={`${name} পণ্যের বিস্তারিত দেখুন`}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#173f2b]/20 bg-[#f7f8f2] py-3 text-sm font-bold text-[#173f2b] transition-all hover:border-[#173f2b] hover:bg-[#eaf0e8]"
        >
          <Eye size={17} />
          বিস্তারিত দেখুন
        </Link>

        {/* Add To Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          aria-label={`${name} কার্টে যোগ করুন`}
          aria-live="polite"
          className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold shadow-sm transition-all duration-300 ${
            isOutOfStock
              ? "cursor-not-allowed bg-gray-300 text-gray-500"
              : added
                ? "bg-green-700 text-white"
                : "bg-[#173f2b] text-white hover:bg-[#245b3b] hover:shadow-lg"
          }`}
        >
          {added ? (
            <>
              <Check size={19} />
              কার্টে যোগ হয়েছে
            </>
          ) : (
            <>
              <ShoppingCart size={19} />
              {isOutOfStock ? "স্টক নেই" : "কার্টে যোগ করুন"}
            </>
          )}
        </button>

        {/* WhatsApp */}
        <a
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} অর্ডার করতে WhatsApp-এ যোগাযোগ করুন`}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#25a765]/25 bg-[#eaf8ef] py-3 text-sm font-bold text-[#16864c] transition-all hover:bg-[#d5f1df]"
        >
          <MessageCircle size={18} />
          WhatsApp-এ যোগাযোগ করুন
          <ArrowUpRight size={16} />
        </a>
      </div>

      {/* Bottom Accent */}
      <div className="h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#173f2b] via-[#f4cc73] to-[#173f2b] transition-transform duration-500 group-hover:scale-x-100" />
    </motion.article>
  );
};

export default ProductCard;
