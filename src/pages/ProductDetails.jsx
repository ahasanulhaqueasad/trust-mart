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
  Star,
  Send,
  User,
  CalendarDays,
} from "lucide-react";

import SEO from "../components/common/SEO";
import { supabase } from "../lib/supabase";
import CartContext from "../context/cartContext";

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const ProductDetails = () => {
  const { id } = useParams();
  const cartContext = useContext(CartContext);
  const addToCart = cartContext?.addToCart;

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  // Review states
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewName, setReviewName] = useState("");
  const [reviewPhone, setReviewPhone] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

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

  // Load approved reviews for this product
  useEffect(() => {
    let isMounted = true;

    const fetchReviews = async () => {
      setReviewsLoading(true);

      try {
        const { data, error: fetchError } = await supabase
          .from("reviews")
          .select("*")
          .eq("product_id", id)
          .eq("is_approved", true)
          .order("created_at", { ascending: false });

        if (fetchError) throw fetchError;

        if (isMounted) {
          setReviews(data || []);
        }
      } catch (err) {
        console.error("Product reviews loading failed:", err);

        if (isMounted) {
          setReviews([]);
        }
      } finally {
        if (isMounted) {
          setReviewsLoading(false);
        }
      }
    };

    fetchReviews();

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

  const handleReviewSubmit = async (event) => {
    event.preventDefault();

    if (!product) return;

    const name = reviewName.trim();
    const phone = reviewPhone.trim();
    const comment = reviewComment.trim();

    if (!name || !comment) {
      setReviewError("আপনার নাম এবং Review লিখুন।");
      return;
    }

    if (name.length > 100) {
      setReviewError("নাম ১০০ অক্ষরের মধ্যে লিখুন।");
      return;
    }

    if (phone.length > 30) {
      setReviewError("ফোন নম্বর সঠিকভাবে লিখুন।");
      return;
    }

    if (comment.length < 5 || comment.length > 2000) {
      setReviewError("Review ৫ থেকে ২০০০ অক্ষরের মধ্যে লিখুন।");
      return;
    }

    setReviewSubmitting(true);
    setReviewError("");
    setReviewSuccess("");

    try {
      const { error: insertError } = await supabase.from("reviews").insert({
        product_id: product.id,
        customer_name: name,
        customer_phone: phone || null,
        rating: reviewRating,
        comment,
        is_approved: false,
      });

      if (insertError) throw insertError;

      setReviewName("");
      setReviewPhone("");
      setReviewRating(5);
      setReviewComment("");
      setReviewSuccess(
        "আপনার Review জমা হয়েছে। Admin অনুমোদন করলে ওয়েবসাইটে প্রকাশিত হবে।",
      );
    } catch (err) {
      console.error("Review submission failed:", err);
      setReviewError(
        err.message || "Review জমা দেওয়া যায়নি। আবার চেষ্টা করুন।",
      );
    } finally {
      setReviewSubmitting(false);
    }
  };

  const orderMessage = product
    ? `আমি ${product.name} পণ্যটি অর্ডার করতে চাই। পরিমাণ: ${quantity} ${product.unit}।`
    : "";

  const whatsappUrl = `https://wa.me/8801838041204?text=${encodeURIComponent(
    orderMessage,
  )}`;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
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

      <section className="w-full overflow-hidden bg-[#f8faf7] py-8 sm:py-10 md:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-5 lg:px-8">
          <Link
            to="/products"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#1d5638] transition hover:gap-3 sm:mb-8 sm:text-base"
          >
            <ArrowLeft size={18} />
            সকল পণ্যে ফিরে যান
          </Link>

          <div className="grid min-w-0 grid-cols-1 gap-6 rounded-2xl bg-white p-3 shadow-sm sm:gap-8 sm:rounded-3xl sm:p-5 md:grid-cols-2 md:gap-10 md:p-8 lg:gap-12 lg:p-10">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="min-w-0 overflow-hidden rounded-xl bg-[#f5f6ef] sm:rounded-2xl"
            >
              <img
                src={product.image || "/images/product-placeholder.png"}
                alt={product.name}
                title={product.name}
                className="h-[280px] w-full object-cover sm:h-[380px] md:h-full md:min-h-[400px] md:max-h-[550px]"
              />
            </motion.div>

            {/* Product Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex min-w-0 flex-col justify-center"
            >
              <span className="mb-3 w-fit max-w-full break-words rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-[#1d5638] sm:mb-4 sm:px-4 sm:text-sm">
                {product.category}
              </span>

              <h1 className="break-words text-2xl font-bold leading-tight text-[#173f2b] sm:text-3xl md:text-4xl">
                {product.name}
              </h1>

              <p className="mt-4 whitespace-pre-line break-words text-sm leading-7 text-gray-600 sm:mt-5 sm:text-base sm:leading-8">
                {product.description ||
                  "এই পণ্য সম্পর্কে বিস্তারিত জানতে আমাদের সঙ্গে যোগাযোগ করুন।"}
              </p>

              {/* Price */}
              <div className="my-5 border-y border-gray-100 py-5 sm:my-6 sm:py-6">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-bold text-[#1d5638] sm:text-4xl">
                    ৳{product.price.toLocaleString("bn-BD")}
                  </span>

                  <span className="text-sm text-gray-500 sm:text-base">
                    / {product.unit}
                  </span>
                </div>

                <p
                  className={`mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold ${
                    isOutOfStock ? "text-red-600" : "text-green-700"
                  }`}
                >
                  <Package size={18} className="shrink-0" />

                  {isOutOfStock
                    ? "বর্তমানে স্টক শেষ"
                    : `স্টকে আছে: ${product.stock.toLocaleString(
                        "bn-BD",
                      )} ${product.unit}`}
                </p>
              </div>

              {/* Quantity Selector */}
              {!isOutOfStock && (
                <div className="mb-5 sm:mb-6">
                  <p className="mb-3 text-sm font-semibold text-gray-800 sm:text-base">
                    পরিমাণ নির্বাচন করুন
                  </p>

                  <div className="flex w-fit max-w-full items-center overflow-hidden rounded-xl border border-gray-200">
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
                <div className="mb-5 rounded-xl bg-[#f5f8f3] p-3 sm:mb-6 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-gray-600 sm:text-base">
                      মোট মূল্য
                    </span>

                    <span className="text-xl font-bold text-[#1d5638] sm:text-2xl">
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
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d5638] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#173f2b] disabled:cursor-not-allowed disabled:bg-gray-400 sm:gap-3 sm:px-6 sm:py-4 sm:text-base"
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
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#173f2b] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#245d3d] sm:gap-3 sm:px-6 sm:py-4 sm:text-base"
              >
                <MessageCircle size={21} />
                WhatsApp-এ অর্ডার করুন
              </a>

              {/* Service Features */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:mt-8 sm:grid-cols-2 sm:pt-6">
                <div className="flex min-w-0 items-center gap-3">
                  <Truck className="shrink-0 text-[#1d5638]" size={24} />
                  <span className="text-sm font-medium text-gray-600">
                    সারা দেশে ডেলিভারি
                  </span>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <ShieldCheck className="shrink-0 text-[#1d5638]" size={24} />
                  <span className="text-sm font-medium text-gray-600">
                    মানসম্মত পণ্য
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Customer Reviews */}
          <section className="mt-8 grid min-w-0 grid-cols-1 gap-5 sm:mt-12 sm:gap-8 lg:grid-cols-2">
            {/* Review Form */}
            <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 md:p-8">
              <div className="mb-5 sm:mb-6">
                <span className="text-xs font-semibold text-[#1d5638] sm:text-sm">
                  CUSTOMER FEEDBACK
                </span>
                <h2 className="mt-2 break-words text-xl font-bold text-[#173f2b] sm:text-2xl">
                  আপনার অভিজ্ঞতা জানান
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  এই পণ্য সম্পর্কে আপনার মতামত ও Rating আমাদের সঙ্গে শেয়ার করুন।
                </p>
              </div>

              {reviewError && (
                <div
                  role="alert"
                  className="mb-5 flex min-w-0 gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  <AlertCircle size={18} className="shrink-0" />
                  <span className="min-w-0 break-words">{reviewError}</span>
                </div>
              )}

              {reviewSuccess && (
                <div
                  role="status"
                  className="mb-5 flex min-w-0 gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700"
                >
                  <Check size={18} className="shrink-0" />
                  <span className="min-w-0 break-words">{reviewSuccess}</span>
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="review-name"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    আপনার নাম *
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={reviewName}
                    onChange={(event) => setReviewName(event.target.value)}
                    placeholder="আপনার নাম লিখুন"
                    maxLength={100}
                    required
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1d5638] focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-phone"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    ফোন নম্বর
                  </label>
                  <input
                    id="review-phone"
                    type="tel"
                    value={reviewPhone}
                    onChange={(event) => setReviewPhone(event.target.value)}
                    placeholder="01XXXXXXXXX"
                    maxLength={30}
                    className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1d5638] focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-gray-700">
                    আপনার Rating *
                  </label>

                  <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        aria-label={`${star} স্টার`}
                        aria-pressed={reviewRating === star}
                        className="rounded-md p-1 transition hover:scale-110"
                      >
                        <Star
                          size={26}
                          fill={star <= reviewRating ? "currentColor" : "none"}
                          className={
                            star <= reviewRating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      </button>
                    ))}

                    <span className="ml-1 text-sm font-semibold text-gray-600 sm:ml-2">
                      {reviewRating}/5
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-comment"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    আপনার Review *
                  </label>
                  <textarea
                    id="review-comment"
                    value={reviewComment}
                    onChange={(event) => setReviewComment(event.target.value)}
                    placeholder="পণ্যটি কেমন লেগেছে লিখুন..."
                    rows={5}
                    minLength={5}
                    maxLength={2000}
                    required
                    className="w-full min-w-0 resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#1d5638] focus:ring-2 focus:ring-green-100"
                  />
                  <p className="mt-1 text-right text-xs text-gray-400">
                    {reviewComment.length}/2000
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={reviewSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d5638] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#173f2b] disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-base"
                >
                  {reviewSubmitting ? (
                    <>
                      <LoaderCircle size={19} className="animate-spin" />
                      জমা হচ্ছে...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Review জমা দিন
                    </>
                  )}
                </button>

                <p className="text-center text-xs leading-5 text-gray-400">
                  আপনার Review Admin যাচাই করার পর ওয়েবসাইটে প্রকাশিত হবে।
                </p>
              </form>
            </div>

            {/* Approved Reviews List */}
            <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 md:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-[#1d5638] sm:text-sm">
                    CUSTOMER REVIEWS
                  </span>
                  <h2 className="mt-2 break-words text-xl font-bold text-[#173f2b] sm:text-2xl">
                    গ্রাহকদের মতামত
                  </h2>
                </div>

                <div className="shrink-0 rounded-xl bg-green-50 px-3 py-2 text-xs font-bold text-[#1d5638] sm:text-sm">
                  {reviews.length.toLocaleString("bn-BD")} Reviews
                </div>
              </div>

              {reviewsLoading ? (
                <div className="flex min-h-48 items-center justify-center gap-3 text-sm text-gray-500">
                  <LoaderCircle
                    size={23}
                    className="animate-spin text-[#1d5638]"
                  />
                  Review লোড হচ্ছে...
                </div>
              ) : reviews.length === 0 ? (
                <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl bg-[#f8faf7] px-4 text-center">
                  <MessageCircle size={38} className="mb-3 text-gray-300" />
                  <h3 className="font-bold text-gray-700">
                    এখনো কোনো Review নেই
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    এই পণ্যের প্রথম Review আপনিই দিতে পারেন।
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <article
                      key={review.id}
                      className="min-w-0 rounded-2xl border border-gray-100 p-3 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-[#1d5638]">
                            <User size={19} />
                          </div>

                          <div className="min-w-0">
                            <h3 className="break-words font-bold text-gray-800">
                              {review.customer_name}
                            </h3>
                            <p className="mt-1 flex flex-wrap items-center gap-1 text-xs text-gray-400">
                              <CalendarDays size={13} className="shrink-0" />
                              {formatDate(review.created_at)}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Star
                              key={index}
                              size={15}
                              fill={
                                index < Number(review.rating)
                                  ? "currentColor"
                                  : "none"
                              }
                              className={
                                index < Number(review.rating)
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              }
                            />
                          ))}
                        </div>
                      </div>

                      <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-600">
                        {review.comment}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </>
  );
};

export default ProductDetails;
