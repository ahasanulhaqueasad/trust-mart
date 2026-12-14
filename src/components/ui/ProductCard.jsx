import { motion } from "motion/react";
import {
  MessageCircle,
  ArrowUpRight,
  ShoppingCart,
  Check,
  Eye,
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

  const orderUrl = `https://wa.me/8801838041204?text=${encodeURIComponent(
    orderMessage,
  )}`;

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    addToCart(product);
    setAdded(true);
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      {/* Product Image */}
      <div className="relative h-56 overflow-hidden bg-[#f5f6ef]">
        <img
          src={image || "/images/product-placeholder.png"}
          alt={`${name} - Trust Mart-এর পণ্য`}
          title={name}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
          decoding="async"
        />

        {isOutOfStock && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white">
            স্টক শেষ
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="p-5">
        <h3 className="mb-2 text-xl font-bold text-[#173f2b]">{name}</h3>

        <p className="min-h-14 text-sm leading-7 text-gray-600">
          {description || "এই পণ্য সম্পর্কে বিস্তারিত জানতে যোগাযোগ করুন।"}
        </p>

        {/* Price */}
        {price != null && (
          <div className="mb-5 mt-4">
            <span className="text-2xl font-bold text-[#1d5638]">
              ৳{Number(price).toLocaleString("bn-BD")}
            </span>

            {unit && (
              <span className="ml-1 text-sm text-gray-500">/ {unit}</span>
            )}
          </div>
        )}

        {/* Stock Information */}
        <p
          className={`mb-4 text-sm font-medium ${
            isOutOfStock ? "text-red-600" : "text-green-700"
          }`}
        >
          {isOutOfStock
            ? "বর্তমানে স্টক নেই"
            : `স্টকে আছে: ${Number(stock).toLocaleString("bn-BD")} টি`}
        </p>

        {/* Product Details */}
        <Link
          to={`/products/${id}`}
          aria-label={`${name} পণ্যের বিস্তারিত দেখুন`}
          className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#1d5638] py-3 font-semibold text-[#1d5638] transition-colors hover:bg-[#f0f5ef]"
        >
          <Eye size={18} aria-hidden="true" />
          <span>বিস্তারিত দেখুন</span>
        </Link>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d5638] py-3 font-semibold text-white transition-colors hover:bg-[#173f2b] disabled:cursor-not-allowed disabled:bg-gray-400"
          aria-label={`${name} কার্টে যোগ করুন`}
          aria-live="polite"
        >
          {added ? (
            <>
              <Check size={18} aria-hidden="true" />
              <span>কার্টে যোগ হয়েছে</span>
            </>
          ) : (
            <>
              <ShoppingCart size={18} aria-hidden="true" />
              <span>{isOutOfStock ? "স্টক নেই" : "কার্টে যোগ করুন"}</span>
            </>
          )}
        </button>

        {/* WhatsApp Order */}
        <a
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} অর্ডার করতে WhatsApp-এ যোগাযোগ করুন`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173f2b] py-3 font-semibold text-white transition-colors hover:bg-[#1d5638]"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp-এ যোগাযোগ করুন</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  );
};

export default ProductCard;
