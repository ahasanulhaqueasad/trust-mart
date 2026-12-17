import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  Copy,
  CreditCard,
  MapPin,
  Package,
  ShoppingBag,
  User,
  LoaderCircle,
} from "lucide-react";

import SEO from "../components/common/SEO";
import { useCart } from "../context/useCart";

const PAYMENT_NUMBER = "01838041204";

// Delivery charge is calculated from the selected district.
// Origin: Satkhira, Khulna, Bangladesh.
const DISTRICTS = [
  { name: "বরগুনা", division: "বরিশাল" },
  { name: "বরিশাল", division: "বরিশাল" },
  { name: "ভোলা", division: "বরিশাল" },
  { name: "ঝালকাঠি", division: "বরিশাল" },
  { name: "পটুয়াখালী", division: "বরিশাল" },
  { name: "পিরোজপুর", division: "বরিশাল" },

  { name: "বান্দরবান", division: "চট্টগ্রাম" },
  { name: "ব্রাহ্মণবাড়িয়া", division: "চট্টগ্রাম" },
  { name: "চাঁদপুর", division: "চট্টগ্রাম" },
  { name: "চট্টগ্রাম", division: "চট্টগ্রাম" },
  { name: "কুমিল্লা", division: "চট্টগ্রাম" },
  { name: "কক্সবাজার", division: "চট্টগ্রাম" },
  { name: "ফেনী", division: "চট্টগ্রাম" },
  { name: "খাগড়াছড়ি", division: "চট্টগ্রাম" },
  { name: "লক্ষ্মীপুর", division: "চট্টগ্রাম" },
  { name: "নোয়াখালী", division: "চট্টগ্রাম" },
  { name: "রাঙ্গামাটি", division: "চট্টগ্রাম" },

  { name: "ঢাকা", division: "ঢাকা" },
  { name: "ফরিদপুর", division: "ঢাকা" },
  { name: "গাজীপুর", division: "ঢাকা" },
  { name: "গোপালগঞ্জ", division: "ঢাকা" },
  { name: "কিশোরগঞ্জ", division: "ঢাকা" },
  { name: "মাদারীপুর", division: "ঢাকা" },
  { name: "মানিকগঞ্জ", division: "ঢাকা" },
  { name: "মুন্সিগঞ্জ", division: "ঢাকা" },
  { name: "নারায়ণগঞ্জ", division: "ঢাকা" },
  { name: "নরসিংদী", division: "ঢাকা" },
  { name: "রাজবাড়ী", division: "ঢাকা" },
  { name: "শরীয়তপুর", division: "ঢাকা" },
  { name: "টাঙ্গাইল", division: "ঢাকা" },

  { name: "বাগেরহাট", division: "খুলনা" },
  { name: "চুয়াডাঙ্গা", division: "খুলনা" },
  { name: "যশোর", division: "খুলনা" },
  { name: "ঝিনাইদহ", division: "খুলনা" },
  { name: "খুলনা", division: "খুলনা" },
  { name: "কুষ্টিয়া", division: "খুলনা" },
  { name: "মাগুরা", division: "খুলনা" },
  { name: "মেহেরপুর", division: "খুলনা" },
  { name: "নড়াইল", division: "খুলনা" },
  { name: "সাতক্ষীরা", division: "খুলনা" },

  { name: "জামালপুর", division: "ময়মনসিংহ" },
  { name: "ময়মনসিংহ", division: "ময়মনসিংহ" },
  { name: "নেত্রকোণা", division: "ময়মনসিংহ" },
  { name: "শেরপুর", division: "ময়মনসিংহ" },

  { name: "বগুড়া", division: "রাজশাহী" },
  { name: "জয়পুরহাট", division: "রাজশাহী" },
  { name: "নওগাঁ", division: "রাজশাহী" },
  { name: "নাটোর", division: "রাজশাহী" },
  { name: "চাঁপাইনবাবগঞ্জ", division: "রাজশাহী" },
  { name: "পাবনা", division: "রাজশাহী" },
  { name: "রাজশাহী", division: "রাজশাহী" },
  { name: "সিরাজগঞ্জ", division: "রাজশাহী" },

  { name: "দিনাজপুর", division: "রংপুর" },
  { name: "গাইবান্ধা", division: "রংপুর" },
  { name: "কুড়িগ্রাম", division: "রংপুর" },
  { name: "লালমনিরহাট", division: "রংপুর" },
  { name: "নীলফামারী", division: "রংপুর" },
  { name: "পঞ্চগড়", division: "রংপুর" },
  { name: "রংপুর", division: "রংপুর" },
  { name: "ঠাকুরগাঁও", division: "রংপুর" },

  { name: "হবিগঞ্জ", division: "সিলেট" },
  { name: "মৌলভীবাজার", division: "সিলেট" },
  { name: "সুনামগঞ্জ", division: "সিলেট" },
  { name: "সিলেট", division: "সিলেট" },
];

const getDeliveryFee = (district) => {
  if (!district) return 0;

  if (district === "সাতক্ষীরা") {
    return 60;
  }

  const selectedDistrict = DISTRICTS.find((item) => item.name === district);

  if (selectedDistrict?.division === "খুলনা") {
    return 80;
  }

  return 120;
};

const formatPrice = (price) => {
  const amount = Number(price);

  return `৳${(Number.isFinite(amount) ? amount : 0).toLocaleString("en-BD")}`;
};

const getQuantity = (item) => {
  const quantity = Number(item.quantity);

  return Number.isInteger(quantity) && quantity > 0 ? quantity : 1;
};

const getMinimumQuantity = (item) => {
  if (!item.isWholesale) return 1;

  const minimum = Number(item.minOrder);

  return Number.isInteger(minimum) && minimum > 0 ? minimum : 1;
};

const getItemTotal = (item) => {
  const price = Number(item.price);

  return (Number.isFinite(price) ? price : 0) * getQuantity(item);
};

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    district: "",
    upazila: "",
    address: "",
    paymentMethod: "bkash",
    transactionId: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [successOrder, setSuccessOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  const copyTimerRef = useRef(null);
  const submitLockRef = useRef(false);

  const deliveryFee = getDeliveryFee(formData.district);
  const totalAmount = Number(cartTotal || 0) + deliveryFee;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const copyPaymentNumber = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(PAYMENT_NUMBER);

      setCopied(true);
      setFormMessage("");

      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }

      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      setFormMessage("নম্বর কপি করা যায়নি। অনুগ্রহ করে নিজে কপি করুন।");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitLockRef.current) return;

    setFormMessage("");

    if (cartItems.length === 0) {
      setFormMessage("আপনার কার্টে কোনো পণ্য নেই।");
      return;
    }

    for (const item of cartItems) {
      const quantity = getQuantity(item);
      const minimumQuantity = getMinimumQuantity(item);

      if (quantity < minimumQuantity) {
        setFormMessage(
          `${item.name}: সর্বনিম্ন ${minimumQuantity} ${item.unit || "টি"} অর্ডার করতে হবে।`,
        );
        return;
      }

      if (item.id == null || item.id === "") {
        setFormMessage("কার্টে একটি পণ্যের ID পাওয়া যায়নি।");
        return;
      }

      if (item.isWholesale && !item.originalProductId) {
        setFormMessage(
          `${item.name}: পাইকারি পণ্যের মূল Product ID পাওয়া যায়নি।`,
        );
        return;
      }
    }

    const customerName = formData.customerName.trim();
    const phone = formData.phone.trim();
    const district = formData.district.trim();
    const upazila = formData.upazila.trim();
    const address = formData.address.trim();
    const transactionId = formData.transactionId.trim();

    if (customerName.length < 2) {
      setFormMessage("অনুগ্রহ করে আপনার সম্পূর্ণ নাম লিখুন।");
      return;
    }

    if (!/^01[3-9]\d{8}$/.test(phone)) {
      setFormMessage("সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন।");
      return;
    }

    if (!district || !upazila || address.length < 5) {
      setFormMessage("অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।");
      return;
    }

    if (!["bkash", "nagad"].includes(formData.paymentMethod)) {
      setFormMessage("অনুগ্রহ করে একটি সঠিক পেমেন্ট মাধ্যম নির্বাচন করুন।");
      return;
    }

    if (transactionId.length < 5 || transactionId.length > 30) {
      setFormMessage("সঠিক Transaction ID লিখুন।");
      return;
    }

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

    if (!supabaseUrl || !supabaseKey) {
      setFormMessage("সার্ভার কনফিগারেশন পাওয়া যায়নি।");
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${supabaseUrl.replace(/\/+$/, "")}/functions/v1/rapid-processor`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
          },
          body: JSON.stringify({
            customerName,
            phone,
            district,
            upazila,
            address,
            paymentMethod: formData.paymentMethod,
            transactionId,

            items: cartItems.map((item) => ({
              id: item.isWholesale ? item.originalProductId : item.id,
              quantity: getQuantity(item),
              orderType: item.isWholesale ? "wholesale" : "retail",
            })),
          }),
        },
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ||
            result?.error ||
            "অর্ডার জমা দেওয়া যায়নি। আবার চেষ্টা করুন।",
        );
      }

      if (!result?.success || !result?.order?.orderNumber) {
        throw new Error(
          result?.message || "সার্ভার থেকে সঠিক অর্ডার তথ্য পাওয়া যায়নি।",
        );
      }

      setSuccessOrder(result.order);
      clearCart();
    } catch (error) {
      setFormMessage(
        error.message || "সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
      );
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Checkout | Trust Mart"
        description="Trust Mart থেকে আপনার পছন্দের খুচরা ও পাইকারি পণ্য অর্ডার করুন।"
        path="/checkout"
      />

      <section className="min-h-screen bg-[#f8faf7] py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8">
          {successOrder ? (
            <div className="mx-auto w-full max-w-xl rounded-2xl bg-white p-5 text-center shadow-sm sm:rounded-3xl sm:p-8 md:p-12">
              <CheckCircle
                size={64}
                className="mx-auto mb-5 text-green-600"
                aria-hidden="true"
              />

              <h1 className="mb-3 text-2xl font-bold text-[#173f2b] sm:text-3xl">
                অর্ডার সফলভাবে জমা হয়েছে!
              </h1>

              <p className="mb-6 text-sm leading-7 text-gray-600 sm:text-base">
                আপনার অর্ডারটি গ্রহণ করা হয়েছে। পেমেন্ট যাচাইয়ের পর আমাদের টিম
                আপনার সঙ্গে যোগাযোগ করবে।
              </p>

              <div className="mb-6 rounded-xl bg-[#f1f7f1] p-4 sm:p-5">
                <p className="mb-2 text-sm text-gray-600">আপনার Order Number</p>

                <p className="break-all text-xl font-bold text-[#1d5638] sm:text-2xl">
                  #{successOrder.orderNumber}
                </p>

                <p className="mt-4 text-sm text-gray-600">মোট অর্ডার মূল্য</p>

                <p className="text-xl font-bold text-[#1d5638]">
                  {formatPrice(successOrder.totalAmount)}
                </p>

                <p className="mt-3 text-sm font-medium text-orange-600">
                  পেমেন্ট যাচাইয়ের অপেক্ষায়
                </p>
              </div>

              <Link
                to="/products"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d5638] px-6 py-3 font-semibold text-white transition hover:bg-[#173f2b] sm:w-auto"
              >
                <ShoppingBag size={18} aria-hidden="true" />
                আরও পণ্য দেখুন
              </Link>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="mx-auto w-full max-w-xl rounded-2xl bg-white p-5 text-center shadow-sm sm:rounded-3xl sm:p-10">
              <ShoppingBag
                size={56}
                className="mx-auto mb-5 text-gray-400"
                aria-hidden="true"
              />

              <h1 className="mb-3 text-2xl font-bold text-[#173f2b]">
                আপনার কার্ট খালি
              </h1>

              <p className="mb-6 text-sm text-gray-600 sm:text-base">
                অর্ডার করার জন্য প্রথমে কার্টে পণ্য যোগ করুন।
              </p>

              <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  to="/products"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d5638] px-6 py-3 font-semibold text-white hover:bg-[#173f2b] sm:w-auto"
                >
                  <ShoppingBag size={18} aria-hidden="true" />
                  খুচরা পণ্য
                </Link>

                <Link
                  to="/paikari"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1d5638] px-6 py-3 font-semibold text-[#1d5638] hover:bg-[#1d5638] hover:text-white sm:w-auto"
                >
                  <Package size={18} aria-hidden="true" />
                  পাইকারি পণ্য
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-7 sm:mb-10">
                <Link
                  to="/cart"
                  className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#1d5638] hover:underline"
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                  কার্টে ফিরে যান
                </Link>

                <h1 className="text-2xl font-bold text-[#173f2b] sm:text-3xl md:text-4xl">
                  Checkout
                </h1>

                <p className="mt-2 text-sm text-gray-600 sm:text-base">
                  আপনার ডেলিভারি ও পেমেন্টের তথ্য পূরণ করুন।
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="grid min-w-0 grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-3"
              >
                <div className="min-w-0 space-y-5 sm:space-y-8 lg:col-span-2">
                  {/* Customer Information */}
                  <div className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6 md:p-8">
                    <div className="mb-6 flex items-center gap-3">
                      <User
                        className="shrink-0 text-[#1d5638]"
                        aria-hidden="true"
                      />

                      <h2 className="text-lg font-bold text-[#173f2b] sm:text-xl">
                        কাস্টমারের তথ্য
                      </h2>
                    </div>

                    <div className="space-y-5">
                      <div className="min-w-0">
                        <label
                          htmlFor="customerName"
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          আপনার নাম *
                        </label>

                        <input
                          id="customerName"
                          type="text"
                          name="customerName"
                          value={formData.customerName}
                          onChange={handleChange}
                          placeholder="আপনার সম্পূর্ণ নাম"
                          minLength={2}
                          maxLength={100}
                          autoComplete="name"
                          required
                          className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#1d5638] focus:ring-2 focus:ring-[#1d5638]/10"
                        />
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          মোবাইল নম্বর *
                        </label>

                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="01XXXXXXXXX"
                          pattern="01[3-9][0-9]{8}"
                          maxLength={11}
                          autoComplete="tel"
                          inputMode="numeric"
                          required
                          className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#1d5638] focus:ring-2 focus:ring-[#1d5638]/10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Delivery Information */}
                  <div className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6 md:p-8">
                    <div className="mb-6 flex items-center gap-3">
                      <MapPin
                        className="shrink-0 text-[#1d5638]"
                        aria-hidden="true"
                      />

                      <h2 className="text-lg font-bold text-[#173f2b] sm:text-xl">
                        ডেলিভারি ঠিকানা
                      </h2>
                    </div>

                    <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
                      <div className="min-w-0">
                        <label
                          htmlFor="district"
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          জেলা *
                        </label>

                        <select
                          id="district"
                          name="district"
                          value={formData.district}
                          onChange={handleChange}
                          autoComplete="address-level1"
                          required
                          className="w-full min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#1d5638] focus:ring-2 focus:ring-[#1d5638]/10"
                        >
                          <option value="">জেলা নির্বাচন করুন</option>

                          {DISTRICTS.map((district) => (
                            <option key={district.name} value={district.name}>
                              {district.name} জেলা ({district.division} বিভাগ)
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="min-w-0">
                        <label
                          htmlFor="upazila"
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          উপজেলা / থানা *
                        </label>

                        <input
                          id="upazila"
                          type="text"
                          name="upazila"
                          value={formData.upazila}
                          onChange={handleChange}
                          placeholder="আপনার উপজেলা"
                          required
                          className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#1d5638] focus:ring-2 focus:ring-[#1d5638]/10"
                        />
                      </div>

                      <div className="min-w-0 md:col-span-2">
                        <label
                          htmlFor="address"
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          সম্পূর্ণ ঠিকানা *
                        </label>

                        <textarea
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="বাসা/গ্রাম, রাস্তা, এলাকার নাম লিখুন"
                          minLength={5}
                          maxLength={500}
                          autoComplete="street-address"
                          required
                          rows={4}
                          className="w-full min-w-0 resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#1d5638] focus:ring-2 focus:ring-[#1d5638]/10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Information */}
                  <div className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6 md:p-8">
                    <div className="mb-6 flex items-center gap-3">
                      <CreditCard
                        className="shrink-0 text-[#1d5638]"
                        aria-hidden="true"
                      />

                      <h2 className="text-lg font-bold text-[#173f2b] sm:text-xl">
                        পেমেন্ট তথ্য
                      </h2>
                    </div>

                    <p className="mb-4 text-sm leading-6 text-gray-600">
                      নিচের যেকোনো একটি Personal Account-এ Send Money করুন।
                    </p>

                    <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4">
                      <label
                        className={`cursor-pointer rounded-xl border-2 p-3 text-center transition sm:p-4 ${
                          formData.paymentMethod === "bkash"
                            ? "border-pink-500 bg-pink-50"
                            : "border-gray-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="bkash"
                          checked={formData.paymentMethod === "bkash"}
                          onChange={handleChange}
                          className="sr-only"
                        />

                        <span className="font-bold text-pink-600">bKash</span>

                        <span className="mt-1 block text-xs text-gray-500">
                          Personal
                        </span>
                      </label>

                      <label
                        className={`cursor-pointer rounded-xl border-2 p-3 text-center transition sm:p-4 ${
                          formData.paymentMethod === "nagad"
                            ? "border-orange-500 bg-orange-50"
                            : "border-gray-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="nagad"
                          checked={formData.paymentMethod === "nagad"}
                          onChange={handleChange}
                          className="sr-only"
                        />

                        <span className="font-bold text-orange-600">Nagad</span>

                        <span className="mt-1 block text-xs text-gray-500">
                          Personal
                        </span>
                      </label>
                    </div>

                    <div className="mb-6 rounded-xl bg-[#f1f7f1] p-4 sm:p-5">
                      <p className="mb-2 text-sm font-medium text-gray-600">
                        Send Money করুন এই নম্বরে
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="break-all text-xl font-bold tracking-wide text-[#173f2b] sm:text-2xl">
                          {PAYMENT_NUMBER}
                        </span>

                        <button
                          type="button"
                          onClick={copyPaymentNumber}
                          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-[#1d5638] shadow-sm hover:bg-gray-50"
                        >
                          <Copy size={16} aria-hidden="true" />
                          {copied ? "কপি হয়েছে" : "Copy"}
                        </button>
                      </div>

                      <p className="mt-4 text-sm leading-6 text-gray-600">
                        ১. আপনার নির্বাচিত পেমেন্ট মাধ্যম থেকে Send Money করুন।
                        <br />
                        ২. পেমেন্টের পর পাওয়া Transaction ID নিচে লিখুন।
                        <br />
                        ৩. পেমেন্ট যাচাইয়ের পর অর্ডার নিশ্চিত করা হবে।
                      </p>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="transactionId"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Transaction ID *
                      </label>

                      <input
                        id="transactionId"
                        type="text"
                        name="transactionId"
                        value={formData.transactionId}
                        onChange={handleChange}
                        placeholder="আপনার Transaction ID লিখুন"
                        minLength={5}
                        maxLength={30}
                        required
                        className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 uppercase outline-none focus:border-[#1d5638] focus:ring-2 focus:ring-[#1d5638]/10"
                      />
                    </div>
                  </div>

                  {formMessage && (
                    <div
                      role="alert"
                      className="min-w-0 break-words rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700 sm:p-4"
                    >
                      {formMessage}
                    </div>
                  )}
                </div>

                {/* Order Summary */}
                <div className="h-fit min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-24">
                  <div className="mb-6 flex items-center gap-3">
                    <Package
                      className="shrink-0 text-[#1d5638]"
                      aria-hidden="true"
                    />

                    <h2 className="text-lg font-bold text-[#173f2b] sm:text-xl">
                      অর্ডার সারাংশ
                    </h2>
                  </div>

                  <div className="mb-5 space-y-4">
                    {cartItems.map((item) => {
                      const quantity = getQuantity(item);
                      const itemTotal = getItemTotal(item);

                      return (
                        <div
                          key={item.id}
                          className="flex min-w-0 items-center justify-between gap-2 sm:gap-3"
                        >
                          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.name || "পণ্যের ছবি"}
                                loading="lazy"
                                decoding="async"
                                className="h-12 w-12 shrink-0 rounded-lg object-cover sm:h-14 sm:w-14"
                              />
                            ) : (
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-100 sm:h-14 sm:w-14">
                                <Package
                                  size={22}
                                  className="text-gray-400"
                                  aria-hidden="true"
                                />
                              </div>
                            )}

                            <div className="min-w-0">
                              <p className="break-words text-sm font-semibold text-gray-800">
                                {item.name}
                              </p>

                              <p className="text-xs text-gray-500">
                                {formatPrice(item.price)} × {quantity}
                              </p>

                              {item.isWholesale && (
                                <span className="text-xs font-semibold text-orange-600">
                                  পাইকারি
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="shrink-0 text-xs font-bold text-[#173f2b] sm:text-sm">
                            {formatPrice(itemTotal)}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-3 border-t border-gray-100 pt-5">
                    <div className="flex justify-between gap-3 text-sm text-gray-600">
                      <span>Subtotal</span>
                      <span className="shrink-0">{formatPrice(cartTotal)}</span>
                    </div>

                    <div className="flex justify-between gap-3 text-sm text-gray-600">
                      <span>Delivery Charge</span>
                      <span className="shrink-0 text-right">
                        {formData.district
                          ? formatPrice(deliveryFee)
                          : "জেলা নির্বাচন করুন"}
                      </span>
                    </div>

                    <p className="text-xs leading-5 text-gray-500">
                      সাতক্ষীরা: ৳৬০, খুলনা বিভাগের অন্য জেলা: ৳৮০, অন্যান্য
                      বিভাগ: ৳১২০।
                    </p>

                    <div className="flex justify-between gap-3 border-t border-gray-100 pt-4 text-lg font-bold text-[#173f2b]">
                      <span>সর্বমোট</span>
                      <span className="shrink-0">
                        {formatPrice(totalAmount)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1d5638] px-4 py-4 text-sm font-bold text-white transition hover:bg-[#173f2b] disabled:cursor-not-allowed disabled:opacity-60 sm:px-5 sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle
                          size={20}
                          className="animate-spin"
                          aria-hidden="true"
                        />
                        অর্ডার জমা হচ্ছে...
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={20} aria-hidden="true" />
                        অর্ডার কনফার্ম করুন
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                    আপনার তথ্য নিরাপদে সংরক্ষণ করা হবে।
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Checkout;
