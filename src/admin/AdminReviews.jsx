import { useCallback, useEffect, useMemo, useState } from "react";
import {
  MessageSquare,
  Search,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
  Trash2,
  Star,
  User,
  CalendarDays,
  ShieldCheck,
  ShieldX,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchReviews = useCallback(async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      setReviews(data || []);
      setError("");
    } catch (err) {
      console.error("Reviews loading failed:", err);
      setError(err.message || "রিভিউ লোড করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadReviews = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from("reviews")
          .select("*")
          .order("created_at", { ascending: false });

        if (fetchError) throw fetchError;

        if (active) {
          setReviews(data || []);
          setError("");
        }
      } catch (err) {
        console.error("Reviews loading failed:", err);

        if (active) {
          setError(err.message || "রিভিউ লোড করা যায়নি।");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadReviews();

    return () => {
      active = false;
    };
  }, []);

  const handleRefresh = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    await fetchReviews();
  };

  const handleApproval = async (review) => {
    if (updatingId !== null) return;

    const nextStatus = !review.is_approved;
    const confirmed = window.confirm(
      nextStatus
        ? "এই রিভিউটি প্রকাশ করতে চান?"
        : "এই রিভিউটি অপ্রকাশিত করতে চান?",
    );

    if (!confirmed) return;

    setUpdatingId(review.id);
    setError("");
    setSuccess("");

    try {
      const { data, error: updateError } = await supabase
        .from("reviews")
        .update({ is_approved: nextStatus })
        .eq("id", review.id)
        .select()
        .maybeSingle();

      if (updateError) throw updateError;
      if (!data)
        throw new Error("রিভিউ আপডেট হয়নি। Admin Permission যাচাই করুন।");

      setReviews((previous) =>
        previous.map((item) => (item.id === review.id ? data : item)),
      );

      setSuccess(
        nextStatus
          ? "রিভিউ সফলভাবে প্রকাশ করা হয়েছে।"
          : "রিভিউ অপ্রকাশিত করা হয়েছে।",
      );
    } catch (err) {
      console.error("Review approval failed:", err);
      setError(err.message || "রিভিউ আপডেট করা যায়নি।");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (review) => {
    if (updatingId !== null) return;

    const confirmed = window.confirm(
      "আপনি কি নিশ্চিতভাবে এই রিভিউটি Delete করতে চান? এটি আর ফেরত পাওয়া যাবে না।",
    );

    if (!confirmed) return;

    setUpdatingId(review.id);
    setError("");
    setSuccess("");

    try {
      const { error: deleteError } = await supabase
        .from("reviews")
        .delete()
        .eq("id", review.id);

      if (deleteError) throw deleteError;

      setReviews((previous) =>
        previous.filter((item) => item.id !== review.id),
      );

      setSuccess("রিভিউ সফলভাবে Delete করা হয়েছে।");
    } catch (err) {
      console.error("Review deletion failed:", err);
      setError(err.message || "রিভিউ Delete করা যায়নি।");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredReviews = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return reviews.filter((review) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "approved" && review.is_approved) ||
        (filter === "pending" && !review.is_approved);

      const matchesSearch =
        !keyword ||
        String(review.customer_name || "")
          .toLowerCase()
          .includes(keyword) ||
        String(review.customer_phone || "")
          .toLowerCase()
          .includes(keyword) ||
        String(review.comment || "")
          .toLowerCase()
          .includes(keyword) ||
        String(review.product_id || "")
          .toLowerCase()
          .includes(keyword);

      return matchesFilter && matchesSearch;
    });
  }, [reviews, search, filter]);

  const stats = useMemo(
    () => ({
      total: reviews.length,
      approved: reviews.filter((review) => review.is_approved).length,
      pending: reviews.filter((review) => !review.is_approved).length,
      average:
        reviews.length > 0
          ? (
              reviews.reduce(
                (sum, review) => sum + Number(review.rating || 0),
                0,
              ) / reviews.length
            ).toFixed(1)
          : "0.0",
    }),
    [reviews],
  );

  return (
    <div className="mx-auto w-full max-w-7xl space-y-5 sm:space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700 sm:h-12 sm:w-12">
            <MessageSquare size={25} />
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Reviews Management
            </h2>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              গ্রাহকদের রিভিউ যাচাই, প্রকাশ এবং পরিচালনা করুন।
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:opacity-50 sm:w-auto"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4"
        >
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <span className="break-words">{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700 sm:p-4"
        >
          <CheckCircle size={19} className="mt-0.5 shrink-0" />
          <span className="break-words">{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        <StatCard
          label="Total Reviews"
          value={stats.total}
          icon={<MessageSquare size={21} />}
          color="text-blue-600"
        />
        <StatCard
          label="Approved"
          value={stats.approved}
          icon={<ShieldCheck size={21} />}
          color="text-green-600"
        />
        <StatCard
          label="Pending"
          value={stats.pending}
          icon={<ShieldX size={21} />}
          color="text-amber-600"
        />
        <StatCard
          label="Average Rating"
          value={`${stats.average} / 5`}
          icon={<Star size={21} />}
          color="text-yellow-500"
        />
      </div>

      <section className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full min-w-0 lg:max-w-md">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Customer, Phone, Review বা Product ID..."
              className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
            {[
              { value: "all", label: "All" },
              { value: "pending", label: "Pending" },
              { value: "approved", label: "Approved" },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={`rounded-lg px-2 py-2.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  filter === item.value
                    ? "bg-green-700 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-4 py-4 sm:px-5">
          <h3 className="font-bold text-gray-900">Customer Reviews</h3>
          <p className="mt-1 text-xs text-gray-500">
            {filteredReviews.length}টি রিভিউ পাওয়া গেছে
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 px-4 text-center text-sm text-gray-500">
            <LoaderCircle size={25} className="animate-spin text-green-700" />
            রিভিউ লোড হচ্ছে...
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <MessageSquare size={42} className="mb-3 text-gray-300" />
            <h3 className="font-bold text-gray-700">কোনো রিভিউ পাওয়া যায়নি</h3>
            <p className="mt-2 text-sm text-gray-500">
              Search অথবা Filter পরিবর্তন করে দেখুন।
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col gap-4 p-3 sm:p-5 lg:flex-row lg:items-start lg:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700">
                      <User size={19} />
                    </div>

                    <div className="min-w-0 flex-1 sm:flex-initial">
                      <h4 className="break-words font-bold text-gray-900">
                        {review.customer_name}
                      </h4>
                      <p className="break-all text-xs text-gray-500">
                        {review.customer_phone || "Phone not provided"}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        review.is_approved
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {review.is_approved ? "Approved" : "Pending"}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                    <span className="inline-flex items-center gap-1 text-yellow-500">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          size={15}
                          fill={
                            index < Number(review.rating)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      ))}
                      <span className="ml-1 font-semibold text-gray-600">
                        {review.rating}/5
                      </span>
                    </span>

                    <span className="break-all">
                      Product ID: {review.product_id || "—"}
                    </span>

                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={14} className="shrink-0" />
                      {formatDate(review.created_at)}
                    </span>
                  </div>

                  <p className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-gray-50 p-3 text-sm leading-7 text-gray-700 sm:p-4">
                    {review.comment}
                  </p>
                </div>

                <div className="grid w-full shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:w-auto lg:justify-end">
                  <button
                    type="button"
                    onClick={() => handleApproval(review)}
                    disabled={updatingId !== null}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-2 py-2.5 text-xs font-bold transition disabled:opacity-50 sm:px-3 ${
                      review.is_approved
                        ? "border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                        : "bg-green-700 text-white hover:bg-green-800"
                    }`}
                  >
                    {updatingId === review.id ? (
                      <LoaderCircle size={15} className="animate-spin" />
                    ) : review.is_approved ? (
                      <ShieldX size={15} />
                    ) : (
                      <ShieldCheck size={15} />
                    )}
                    {review.is_approved ? "Unpublish" : "Approve"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(review)}
                    disabled={updatingId !== null}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-2 py-2.5 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-50 sm:px-3"
                  >
                    {updatingId === review.id ? (
                      <LoaderCircle size={15} className="animate-spin" />
                    ) : (
                      <Trash2 size={15} />
                    )}
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }) => (
  <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
    <div className="flex items-center justify-between gap-2">
      <p className="text-xs text-gray-500 sm:text-sm">{label}</p>
      <span className={color}>{icon}</span>
    </div>
    <p className="mt-3 break-words text-2xl font-bold text-gray-900 sm:text-3xl">
      {value}
    </p>
  </div>
);

export default AdminReviews;
