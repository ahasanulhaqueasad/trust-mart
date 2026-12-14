import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ShoppingCart,
  MessageCircle,
  Plus,
  Minus,
  Check,
  Package,
  Truck,
  ShieldCheck,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import SEO from "../components/common/SEO";
import { supabase } from "../lib/supabase";
import CartContext from "../context/cartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const cartContext = useContext(CartContext);
  const addToCart = cartContext?.addToCart;

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from("products")
          .select("*")
          .eq("id", id)
          .eq("is_active", true)
          .maybeSingle();

        if (fetchError) throw fetchError;

        if (!isMounted) return;

        if (!data) {
          setProduct(null);
          setError("এই পণ্যটি পাওয়া যায়নি অথবা বর্তমানে বিক্রির জন্য নেই।");
          return;
        }

        setProduct({
          ...data,
          price: Number(data.price || 0),
          stock: Number(data.stock || 0),
          unit: data.unit || "পিস",
        });

        setError("");
      } catch (err) {
        console.error("Product details loading failed:", err);

        if (isMounted) {
          setError("পণ্যের তথ্য লোড করা যায়নি। আবার চেষ্টা করুন।");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => {
      setAdded(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, [added]);

  const isOutOfStock = !product || product.stock <= 0;

  const handleQuantityChange = (value) => {
    if (!product) return;

    const nextQuantity = Number(value);

    if (!Number.isInteger(nextQuantity)) return;
    if (nextQuantity < 1 || nextQuantity > product.stock) return;

    setQuantity(nextQuantity);
  };

  const handleAddToCart = () => {
    if (!product || isOutOfStock || !addToCart) return;

    addToCart(product, quantity);
    setAdded(true);
  };

  const orderMessage = product
    ? `আমি ${product.name} পণ্যটি অর্ডার করতে চাই। পরিমাণ: ${quantity} ${product.unit}।`
    : "";

  const whatsappUrl = `https://wa.me/8801838041204?text=${encodeURIComponent(
    orderMessage,
  )}`;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <LoaderCircle className="animate-spin text-[#1d5638]" size={42} />
        <p className="text-gray-600">পণ্যের তথ্য লোড হচ্ছে...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <AlertCircle size={56} className="mb-4 text-red-500" />

        <h1 className="text-2xl font-bold text-gray-900">পণ্য পাওয়া যায়নি</h1>

        <p className="mt-3 text-gray-600">
          {error || "এই পণ্যটি বর্তমানে পাওয়া যাচ্ছে না।"}
        </p>

        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1d5638] px-6 py-3 font-semibold text-white transition hover:bg-[#173f2b]"
        >
          <ArrowLeft size={18} />
          সকল পণ্য দেখুন
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${product.name} | Trust Mart`}
        description={
          product.description || `${product.name} কিনুন Trust Mart থেকে।`
        }
      />

      <section className="bg-[#f8faf7] py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Link
            to="/products"
            className="mb-8 inline-flex items-center gap-2 font-medium text-[#1d5638] transition hover:gap-3"
          >
            <ArrowLeft size={18} />
            সকল পণ্যে ফিরে যান
          </Link>

          <div className="grid grid-cols-1 gap-10 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-2 md:gap-12 md:p-10">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="overflow-hidden rounded-2xl bg-[#f5f6ef]"
            >
              <img
                src={product.image || "/images/product-placeholder.png"}
                alt={product.name}
                title={product.name}
                className="h-full max-h-[550px] min-h-[300px] w-full object-cover"
              />
            </motion.div>

            {/* Product Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col justify-center"
            >
              <span className="mb-4 w-fit rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-[#1d5638]">
                {product.category}
              </span>

              <h1 className="text-3xl font-bold leading-tight text-[#173f2b] md:text-4xl">
                {product.name}
              </h1>

              <p className="mt-5 whitespace-pre-line text-base leading-8 text-gray-600">
                {product.description ||
                  "এই পণ্য সম্পর্কে বিস্তারিত জানতে আমাদের সঙ্গে যোগাযোগ করুন।"}
              </p>

              {/* Price */}
              <div className="my-6 border-y border-gray-100 py-6">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-4xl font-bold text-[#1d5638]">
                    ৳{product.price.toLocaleString("bn-BD")}
                  </span>

                  <span className="text-gray-500">/ {product.unit}</span>
                </div>

                <p
                  className={`mt-4 flex items-center gap-2 text-sm font-semibold ${
                    isOutOfStock ? "text-red-600" : "text-green-700"
                  }`}
                >
                  <Package size={18} />

                  {isOutOfStock
                    ? "বর্তমানে স্টক শেষ"
                    : `স্টকে আছে: ${product.stock.toLocaleString(
                        "bn-BD",
                      )} ${product.unit}`}
                </p>
              </div>

              {/* Quantity Selector */}
              {!isOutOfStock && (
                <div className="mb-6">
                  <p className="mb-3 font-semibold text-gray-800">
                    পরিমাণ নির্বাচন করুন
                  </p>

                  <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-200">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                      aria-label="পরিমাণ কমান"
                      className="p-3 text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus size={18} />
                    </button>

                    <span className="min-w-14 text-center font-bold">
                      {quantity.toLocaleString("bn-BD")}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= product.stock}
                      aria-label="পরিমাণ বাড়ান"
                      className="p-3 text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* Total Price */}
              {!isOutOfStock && (
                <div className="mb-6 rounded-xl bg-[#f5f8f3] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-gray-600">মোট মূল্য</span>

                    <span className="text-2xl font-bold text-[#1d5638]">
                      ৳{(product.price * quantity).toLocaleString("bn-BD")}
                    </span>
                  </div>
                </div>
              )}

              {/* Add to Cart */}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock || !addToCart}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#1d5638] px-6 py-4 font-bold text-white transition hover:bg-[#173f2b] disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {added ? (
                  <>
                    <Check size={21} />
                    কার্টে যোগ হয়েছে
                  </>
                ) : (
                  <>
                    <ShoppingCart size={21} />
                    {!addToCart
                      ? "কার্ট সিস্টেম পাওয়া যায়নি"
                      : isOutOfStock
                        ? "স্টক নেই"
                        : "কার্টে যোগ করুন"}
                  </>
                )}
              </button>

              {/* WhatsApp Order */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl bg-[#173f2b] px-6 py-4 font-bold text-white transition hover:bg-[#245d3d]"
              >
                <MessageCircle size={21} />
                WhatsApp-এ অর্ডার করুন
              </a>

              {/* Service Features */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
                <div className="flex items-center gap-3">
                  <Truck className="shrink-0 text-[#1d5638]" size={24} />
                  <span className="text-sm font-medium text-gray-600">
                    সারা দেশে ডেলিভারি
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck className="shrink-0 text-[#1d5638]" size={24} />
                  <span className="text-sm font-medium text-gray-600">
                    মানসম্মত পণ্য
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetails;
