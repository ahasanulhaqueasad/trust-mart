import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ShoppingBag,
  CreditCard,
  Package,
  AlertTriangle,
  ShieldCheck,
  Truck,
  Tag,
} from "lucide-react";

import SEO from "../components/common/SEO";
import { useCart } from "../context/useCart";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
  } = useCart();

  const formatPrice = (price) => {
    const amount = Number(price);
    return `৳${(Number.isFinite(amount) ? amount : 0).toLocaleString("en-BD")}`;
  };

  const getMinimumQuantity = (item) => {
    if (!item.isWholesale) return 1;

    const minimum = Number(item.minOrder);
    return Number.isInteger(minimum) && minimum > 0 ? minimum : 1;
  };

  const getQuantity = (item) => {
    const quantity = Number(item.quantity);
    return Number.isInteger(quantity) && quantity > 0 ? quantity : 1;
  };

  const getStock = (item) => {
    const stock = Number(item.stock);
    return Number.isInteger(stock) && stock >= 0 ? stock : 0;
  };

  const getItemTotal = (item) => {
    const price = Number(item.price);
    return (Number.isFinite(price) ? price : 0) * getQuantity(item);
  };

  const hasStockIssue = cartItems.some(
    (item) =>
      getStock(item) < getMinimumQuantity(item) ||
      getQuantity(item) > getStock(item),
  );

  return (
    <>
      <SEO
        title="শপিং কার্ট | Trust Mart"
        description="Trust Mart-এর শপিং কার্টে আপনার পছন্দের পণ্যগুলো দেখুন, পরিমাণ পরিবর্তন করুন এবং অর্ডারের জন্য প্রস্তুত হোন।"
        path="/cart"
      />

      <section
        className="min-h-[70vh] bg-[#f5f8f5] py-9 sm:py-12 lg:py-16"
        aria-label="শপিং কার্ট"
      >
        <div className="container mx-auto max-w-7xl px-4 lg:px-8">
          {/* Page Header */}
          <div className="mb-9 flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#176b45]/10 text-[#176b45]">
              <ShoppingCart size={30} />
            </div>

            <span className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#176b45]">
              Your Shopping Cart
            </span>

            <h1 className="text-3xl font-extrabold text-[#153d2b] sm:text-4xl">
              আপনার শপিং কার্ট
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              আপনার পছন্দের খুচরা ও পাইকারি পণ্যগুলো এখানে দেখুন এবং অর্ডার
              সম্পন্ন করুন।
            </p>
          </div>

          {cartItems.length === 0 ? (
            /* Empty Cart */
            <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
              <div className="px-5 py-12 text-center sm:px-12 sm:py-16">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#edf5ef]">
                  <ShoppingBag size={43} className="text-[#176b45]" />
                </div>

                <h2 className="text-2xl font-extrabold text-[#153d2b]">
                  আপনার কার্ট এখন খালি!
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                  এখনো কোনো পণ্য কার্টে যোগ করেননি। আমাদের পণ্যসমূহ থেকে আপনার
                  পছন্দের পণ্য নির্বাচন করে কেনাকাটা শুরু করুন।
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176b45] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#105237]"
                  >
                    <ShoppingBag size={18} />
                    খুচরা পণ্য দেখুন
                  </Link>

                  <Link
                    to="/paikari"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#176b45] px-7 py-3.5 text-sm font-bold text-[#176b45] transition hover:bg-[#176b45] hover:text-white"
                  >
                    <Package size={18} />
                    পাইকারি পণ্য দেখুন
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 border-t border-gray-100 bg-gray-50 sm:grid-cols-3">
                <div className="flex items-center justify-center gap-2 px-4 py-4 text-xs font-medium text-gray-500">
                  <ShieldCheck size={17} className="text-[#176b45]" />
                  মানসম্মত পণ্য
                </div>

                <div className="flex items-center justify-center gap-2 border-y border-gray-100 px-4 py-4 text-xs font-medium text-gray-500 sm:border-x sm:border-y-0">
                  <Truck size={17} className="text-[#176b45]" />
                  হোম ডেলিভারি
                </div>

                <div className="flex items-center justify-center gap-2 px-4 py-4 text-xs font-medium text-gray-500">
                  <ShoppingCart size={17} className="text-[#176b45]" />
                  সহজ অর্ডার
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-3">
              {/* Cart Products */}
              <div className="space-y-5 lg:col-span-2">
                {/* Cart Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-4 shadow-sm sm:px-5">
                  <div>
                    <p className="font-bold text-[#153d2b]">কার্টের পণ্যসমূহ</p>
                    <p className="mt-1 text-xs text-gray-500">
                      মোট {cartCount}টি পণ্য
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-red-500 transition hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                    কার্ট খালি করুন
                  </button>
                </div>

                {/* Stock Warning */}
                {hasStockIssue && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-800"
                  >
                    <AlertTriangle size={21} className="mt-0.5 shrink-0" />

                    <div>
                      <p className="text-sm font-bold">স্টক সংক্রান্ত সমস্যা</p>
                      <p className="mt-1 text-xs leading-6">
                        কিছু পণ্যের স্টক পরিবর্তিত হয়েছে। Checkout করার আগে
                        পণ্যের পরিমাণ ঠিক করুন অথবা পণ্যটি সরিয়ে দিন।
                      </p>
                    </div>
                  </div>
                )}

                {/* Product List */}
                {cartItems.map((item) => {
                  const quantity = getQuantity(item);
                  const minimumQuantity = getMinimumQuantity(item);
                  const stock = getStock(item);
                  const itemTotal = getItemTotal(item);

                  const stockIssue =
                    stock < minimumQuantity || quantity > stock;

                  return (
                    <article
                      key={item.id}
                      className="group rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition duration-300 hover:border-[#d6e8db] hover:shadow-md sm:p-5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
                        {/* Product Image */}
                        <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl bg-[#f0f4ef] sm:h-32 sm:w-32">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name || "পণ্যের ছবি"}
                              title={item.name}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              onError={(event) => {
                                event.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <Package size={42} className="text-gray-300" />
                            </div>
                          )}

                          <span
                            className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                              item.isWholesale
                                ? "bg-orange-100 text-orange-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {item.isWholesale ? "পাইকারি" : "খুচরা"}
                          </span>
                        </div>

                        {/* Product Information */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h2 className="break-words text-base font-extrabold text-[#153d2b] sm:text-lg">
                                {item.name}
                              </h2>

                              {item.unit && (
                                <p className="mt-1 text-xs text-gray-500">
                                  প্রতি {item.unit}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`${item.name} কার্ট থেকে সরান`}
                              title="পণ্য সরান"
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="text-lg font-extrabold text-[#176b45]">
                              {formatPrice(item.price)}
                            </span>

                            {item.isWholesale && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-orange-50 px-2 py-1 text-[10px] font-semibold text-orange-700">
                                <Tag size={11} />
                                পাইকারি মূল্য
                              </span>
                            )}
                          </div>

                          {item.isWholesale && (
                            <p className="mt-1 text-xs text-gray-500">
                              সর্বনিম্ন অর্ডার: {minimumQuantity}{" "}
                              {item.unit || "টি"}
                            </p>
                          )}

                          <div
                            className={`mt-2 flex items-center gap-1.5 text-xs font-medium ${
                              stockIssue ? "text-red-600" : "text-green-700"
                            }`}
                          >
                            {stockIssue ? (
                              <AlertTriangle size={14} />
                            ) : (
                              <Package size={14} />
                            )}

                            {stockIssue
                              ? `স্টক সমস্যা: বর্তমানে ${stock} ${item.unit || "টি"} আছে`
                              : `স্টকে আছে: ${stock} ${item.unit || "টি"}`}
                          </div>

                          {/* Quantity and Subtotal */}
                          <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-gray-100 pt-4">
                            <div>
                              <p className="mb-2 text-[11px] font-semibold text-gray-500">
                                পরিমাণ ({item.unit || "টি"})
                              </p>

                              <div className="flex h-10 items-center overflow-hidden rounded-lg border border-gray-200">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.id, quantity - 1)
                                  }
                                  disabled={
                                    quantity <= minimumQuantity || stockIssue
                                  }
                                  aria-label={`${item.name} এর পরিমাণ কমান`}
                                  className="flex h-full w-9 items-center justify-center bg-gray-50 text-gray-600 transition hover:bg-[#edf5ef] hover:text-[#176b45] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  <Minus size={15} />
                                </button>

                                <span
                                  className="w-12 text-center text-sm font-bold text-[#153d2b]"
                                  aria-live="polite"
                                >
                                  {quantity}
                                </span>

                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.id, quantity + 1)
                                  }
                                  disabled={quantity >= stock || stockIssue}
                                  aria-label={`${item.name} এর পরিমাণ বাড়ান`}
                                  className="flex h-full w-9 items-center justify-center bg-gray-50 text-gray-600 transition hover:bg-[#edf5ef] hover:text-[#176b45] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  <Plus size={15} />
                                </button>
                              </div>
                            </div>

                            <div className="text-right">
                              <p className="mb-1 text-[11px] text-gray-500">
                                মোট মূল্য
                              </p>
                              <p className="text-lg font-extrabold text-[#153d2b]">
                                {formatPrice(itemTotal)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}

                {/* Continue Shopping */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-[#176b45] transition hover:bg-[#edf5ef]"
                  >
                    <ArrowLeft size={16} />
                    আরও খুচরা পণ্য কিনুন
                  </Link>

                  <Link
                    to="/paikari"
                    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-[#176b45] transition hover:bg-[#edf5ef]"
                  >
                    <Package size={16} />
                    পাইকারি পণ্য কিনুন
                  </Link>
                </div>
              </div>

              {/* Order Summary */}
              <aside className="lg:sticky lg:top-28 lg:col-span-1">
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                  <div className="bg-[#153d2b] px-5 py-5 text-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                        <ShoppingCart size={20} />
                      </div>

                      <div>
                        <h2 className="font-bold">অর্ডারের সারসংক্ষেপ</h2>
                        <p className="mt-1 text-[11px] text-white/70">
                          আপনার অর্ডারের হিসাব
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="space-y-4 text-sm">
                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">মোট পণ্য</span>
                        <span className="font-bold text-gray-800">
                          {cartCount}টি
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">পণ্যের মূল্য</span>
                        <span className="font-bold text-gray-800">
                          {formatPrice(cartTotal)}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-gray-500">ডেলিভারি চার্জ</span>
                        <span className="text-xs font-medium text-gray-400">
                          Checkout-এ নির্ধারিত হবে
                        </span>
                      </div>
                    </div>

                    <div className="my-5 border-t border-dashed border-gray-200" />

                    <div className="flex items-center justify-between gap-3">
                      <span className="font-bold text-[#153d2b]">সর্বমোট</span>

                      <span className="text-2xl font-extrabold text-[#176b45]">
                        {formatPrice(cartTotal)}
                      </span>
                    </div>

                    <p className="mt-3 text-[11px] leading-6 text-gray-400">
                      ডেলিভারি চার্জ আপনার ঠিকানা অনুযায়ী Checkout করার সময়
                      হিসাব করা হবে।
                    </p>

                    <Link
                      to="/checkout"
                      aria-disabled={hasStockIssue}
                      onClick={(event) => {
                        if (hasStockIssue) event.preventDefault();
                      }}
                      className={`mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition ${
                        hasStockIssue
                          ? "cursor-not-allowed bg-gray-400"
                          : "bg-[#176b45] hover:bg-[#105237] hover:shadow-lg hover:shadow-green-900/10"
                      }`}
                    >
                      <CreditCard size={19} />

                      {hasStockIssue ? "আগে স্টক ঠিক করুন" : "Checkout করুন"}
                    </Link>

                    {hasStockIssue && (
                      <p className="mt-2 text-center text-[11px] text-red-500">
                        Checkout করতে পণ্যের স্টক ঠিক করতে হবে।
                      </p>
                    )}

                    <div className="mt-5 flex items-center justify-center gap-2 border-t border-gray-100 pt-4 text-[11px] text-gray-400">
                      <ShieldCheck size={15} className="text-[#176b45]" />
                      নিরাপদ অর্ডার প্রক্রিয়া
                    </div>
                  </div>
                </div>

                {/* Trust Information */}
                <div className="mt-4 space-y-3 rounded-2xl border border-gray-100 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf5ef] text-[#176b45]">
                      <Truck size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-700">
                        হোম ডেলিভারি
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        সারা বাংলাদেশে ডেলিভারি
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf5ef] text-[#176b45]">
                      <ShieldCheck size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-700">
                        বিশ্বস্ত কেনাকাটা
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        সহজ ও নিরাপদ অর্ডার ব্যবস্থা
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Cart;
