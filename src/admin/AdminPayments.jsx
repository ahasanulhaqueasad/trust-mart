import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CreditCard,
  Search,
  RefreshCw,
  LoaderCircle,
  CheckCircle,
  AlertCircle,
  Clock,
  Banknote,
  Check,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const formatPrice = (value) => `৳${Number(value || 0).toLocaleString("en-BD")}`;

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const getPaymentStatus = (status) => {
  const value = String(status || "pending").toLowerCase();

  if (["paid", "completed", "success"].includes(value)) {
    return {
      label: "Paid",
      className: "bg-green-100 text-green-700",
    };
  }

  if (["failed", "cancelled"].includes(value)) {
    return {
      label: "Failed",
      className: "bg-red-100 text-red-700",
    };
  }

  return {
    label: status || "Pending",
    className: "bg-amber-100 text-amber-700",
  };
};

const AdminPayments = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchPayments = useCallback(async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      setOrders(data || []);
      setError("");
    } catch (err) {
      console.error("Payments loading failed:", err);
      setError(err.message || "Payment তথ্য লোড করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadPayments = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from("orders")
          .select("*")
          .order("created_at", { ascending: false });

        if (fetchError) throw fetchError;

        if (active) {
          setOrders(data || []);
          setError("");
        }
      } catch (err) {
        console.error("Payments loading failed:", err);

        if (active) {
          setError(err.message || "Payment তথ্য লোড করা যায়নি।");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadPayments();

    return () => {
      active = false;
    };
  }, []);

  const handleRefresh = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    await fetchPayments();
  };

  const handleMarkPaid = async (order) => {
    if (updatingId !== null) return;

    const confirmed = window.confirm(
      `Order #${order.order_number || order.id} এর Payment Paid হিসেবে চিহ্নিত করবেন?`,
    );

    if (!confirmed) return;

    setUpdatingId(order.id);
    setError("");
    setSuccess("");

    try {
      const { data, error: updateError } = await supabase
        .from("orders")
        .update({ payment_status: "paid" })
        .eq("id", order.id)
        .select()
        .maybeSingle();

      if (updateError) throw updateError;

      if (!data) {
        throw new Error(
          "Payment Status Update হয়নি। Admin Permission যাচাই করুন।",
        );
      }

      setOrders((previous) =>
        previous.map((item) => (item.id === order.id ? data : item)),
      );

      setSuccess(
        `Order #${order.order_number || order.id} এর Payment Paid হয়েছে।`,
      );
    } catch (err) {
      console.error("Payment update failed:", err);
      setError(err.message || "Payment Status Update করা যায়নি।");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return orders.filter((order) => {
      const status = String(order.payment_status || "pending").toLowerCase();

      const matchesFilter =
        filter === "all" ||
        (filter === "pending" &&
          !["paid", "completed", "success", "failed", "cancelled"].includes(
            status,
          )) ||
        (filter === "paid" &&
          ["paid", "completed", "success"].includes(status)) ||
        (filter === "failed" && ["failed", "cancelled"].includes(status));

      const matchesSearch =
        !keyword ||
        String(order.order_number || "")
          .toLowerCase()
          .includes(keyword) ||
        String(order.customer_name || "")
          .toLowerCase()
          .includes(keyword) ||
        String(order.phone || "")
          .toLowerCase()
          .includes(keyword) ||
        String(order.transaction_id || "")
          .toLowerCase()
          .includes(keyword) ||
        String(order.payment_method || "")
          .toLowerCase()
          .includes(keyword);

      return matchesFilter && matchesSearch;
    });
  }, [orders, search, filter]);

  const stats = useMemo(() => {
    const paid = orders.filter((order) =>
      ["paid", "completed", "success"].includes(
        String(order.payment_status || "").toLowerCase(),
      ),
    );

    const pending = orders.filter((order) => {
      const status = String(order.payment_status || "pending").toLowerCase();

      return !["paid", "completed", "success", "failed", "cancelled"].includes(
        status,
      );
    });

    const failed = orders.filter((order) =>
      ["failed", "cancelled"].includes(
        String(order.payment_status || "").toLowerCase(),
      ),
    );

    return {
      total: orders.length,
      paid: paid.length,
      pending: pending.length,
      failed: failed.length,
      revenue: paid.reduce(
        (sum, order) => sum + Number(order.total_amount || 0),
        0,
      ),
    };
  }, [orders]);

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl space-y-5 sm:space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700 sm:h-12 sm:w-12">
            <CreditCard size={25} />
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Payments Management
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              সকল অর্ডারের পেমেন্ট যাচাই ও পরিচালনা করুন।
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:opacity-50 sm:w-auto"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4"
        >
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <span className="min-w-0 break-words">{error}</span>
        </div>
      )}

      {/* Success */}
      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700 sm:p-4"
        >
          <CheckCircle size={19} className="mt-0.5 shrink-0" />
          <span className="min-w-0 break-words">{success}</span>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-gray-500 sm:text-sm">Total Orders</p>
            <CreditCard className="shrink-0 text-blue-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
            {stats.total}
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-gray-500 sm:text-sm">Paid Payments</p>
            <CheckCircle className="shrink-0 text-green-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-green-700 sm:text-3xl">
            {stats.paid}
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-gray-500 sm:text-sm">Pending Payments</p>
            <Clock className="shrink-0 text-amber-500" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-amber-600 sm:text-3xl">
            {stats.pending}
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-gray-500 sm:text-sm">Paid Amount</p>
            <Banknote className="shrink-0 text-emerald-600" size={21} />
          </div>
          <p className="mt-3 break-words text-xl font-bold text-gray-900 sm:text-2xl">
            {formatPrice(stats.revenue)}
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <section className="min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:p-5">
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
              placeholder="Order, Customer, Phone বা Transaction ID..."
              className="w-full min-w-0 rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { value: "all", label: "All" },
              { value: "pending", label: "Pending" },
              { value: "paid", label: "Paid" },
              { value: "failed", label: "Failed" },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition sm:px-4 ${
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

      {/* Payment Records */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">
          <div>
            <h3 className="font-bold text-gray-900">Payment Records</h3>
            <p className="mt-1 text-xs text-gray-500">
              {filteredOrders.length}টি রেকর্ড পাওয়া গেছে
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-gray-500">
            <LoaderCircle size={25} className="animate-spin text-green-700" />
            Payment তথ্য লোড হচ্ছে...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <CreditCard size={42} className="mb-3 text-gray-300" />
            <h3 className="font-bold text-gray-700">
              কোনো Payment Record পাওয়া যায়নি
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Search অথবা Filter পরিবর্তন করে দেখুন।
            </p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="whitespace-nowrap px-5 py-4 font-semibold">
                    Order
                  </th>
                  <th className="whitespace-nowrap px-5 py-4 font-semibold">
                    Customer
                  </th>
                  <th className="whitespace-nowrap px-5 py-4 font-semibold">
                    Payment
                  </th>
                  <th className="whitespace-nowrap px-5 py-4 font-semibold">
                    Transaction ID
                  </th>
                  <th className="whitespace-nowrap px-5 py-4 font-semibold">
                    Amount
                  </th>
                  <th className="whitespace-nowrap px-5 py-4 font-semibold">
                    Status
                  </th>
                  <th className="whitespace-nowrap px-5 py-4 font-semibold">
                    Date
                  </th>
                  <th className="whitespace-nowrap px-5 py-4 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => {
                  const status = getPaymentStatus(order.payment_status);
                  const isPaid = status.label === "Paid";

                  return (
                    <tr key={order.id} className="transition hover:bg-gray-50">
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                        #{order.order_number || order.id}
                      </td>

                      <td className="max-w-56 px-5 py-4">
                        <p className="break-words font-semibold text-gray-800">
                          {order.customer_name || "Customer"}
                        </p>
                        <p className="mt-1 break-all text-xs text-gray-500">
                          {order.phone || "—"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="font-medium capitalize text-gray-700">
                          {order.payment_method || "—"}
                        </span>
                        {order.payment_number && (
                          <p className="mt-1 break-all text-xs text-gray-500">
                            {order.payment_number}
                          </p>
                        )}
                      </td>

                      <td className="max-w-40 px-5 py-4">
                        <span className="break-all font-mono text-xs text-gray-600">
                          {order.transaction_id || "—"}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-bold text-gray-900">
                        {formatPrice(order.total_amount)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-xs text-gray-500">
                        {formatDate(order.created_at)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        {!isPaid ? (
                          <button
                            type="button"
                            onClick={() => handleMarkPaid(order)}
                            disabled={updatingId !== null}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-green-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {updatingId === order.id ? (
                              <LoaderCircle
                                size={14}
                                className="animate-spin"
                              />
                            ) : (
                              <Check size={14} />
                            )}
                            Mark Paid
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700">
                            <CheckCircle size={15} />
                            Verified
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminPayments;
