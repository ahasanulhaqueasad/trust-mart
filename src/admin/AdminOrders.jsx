import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  LoaderCircle,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const PAYMENT_LABELS = {
  pending: "Pending",
  verified: "Verified",
  rejected: "Rejected",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error: fetchError } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      setOrders(data || []);
    } catch (err) {
      console.error("Order fetching failed:", err);
      setError(err.message || "অর্ডার লোড করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error: fetchError }) => {
        if (!active) return;

        if (fetchError) {
          setError(fetchError.message || "অর্ডার লোড করা যায়নি।");
          return;
        }

        setOrders(data || []);
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "অর্ডার লোড করা যায়নি।");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateOrder = async (orderId, updates) => {
    if (updatingId !== null) return;

    setUpdatingId(orderId);
    setError("");

    try {
      const { data, error: updateError } = await supabase
        .from("orders")
        .update(updates)
        .eq("id", orderId)
        .select()
        .maybeSingle();

      if (updateError) throw updateError;

      if (!data) {
        throw new Error("অর্ডার Update হয়নি। Admin Permission যাচাই করুন।");
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId ? { ...order, ...data } : order,
        ),
      );
    } catch (err) {
      console.error("Order update failed:", err);
      setError(err.message || "অর্ডার Update করা যায়নি।");
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "তারিখ পাওয়া যায়নি";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Invalid Date";
    }

    return parsedDate.toLocaleString("en-BD", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.order_status === "pending",
  ).length;

  const verifiedPayments = orders.filter(
    (order) => order.payment_status === "verified",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.order_status === "delivered",
  ).length;

  return (
    <section className="min-w-0 w-full">
      {/* Page Heading */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Order Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            আপনার সব Customer Order এখানে পরিচালনা করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={fetchOrders}
          disabled={loading}
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-800 disabled:opacity-50 sm:w-auto"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4"
        >
          <p className="min-w-0 break-words">{error}</p>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
            className="shrink-0 font-bold"
          >
            ×
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-4 xl:grid-cols-4">
        {[
          {
            title: "Total Orders",
            value: totalOrders,
            icon: ShoppingBag,
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            title: "Pending Orders",
            value: pendingOrders,
            icon: Clock,
            color: "text-orange-600",
            bg: "bg-orange-50",
          },
          {
            title: "Verified Payments",
            value: verifiedPayments,
            icon: CheckCircle,
            color: "text-green-600",
            bg: "bg-green-50",
          },
          {
            title: "Delivered Orders",
            value: deliveredOrders,
            icon: ShoppingBag,
            color: "text-purple-600",
            bg: "bg-purple-50",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="min-w-0 rounded-xl bg-white p-3 shadow-sm sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="min-w-0 text-xs text-gray-500 sm:text-sm">
                  {stat.title}
                </p>
                <span className={`shrink-0 rounded-lg p-1.5 sm:p-2 ${stat.bg}`}>
                  <Icon className={stat.color} size={19} />
                </span>
              </div>

              <p className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="min-w-0 overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="border-b border-gray-200 px-4 py-4 sm:px-5">
          <h2 className="font-bold text-gray-900">All Orders</h2>
          <p className="mt-1 text-xs text-gray-500">
            Total {totalOrders} orders found
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-gray-500">
            <LoaderCircle className="animate-spin" />
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="py-16 text-center text-gray-500">
            <ShoppingBag className="mx-auto mb-3" size={36} />
            <p>এখনো কোনো Order পাওয়া যায়নি।</p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="whitespace-nowrap px-5 py-4">Order</th>
                  <th className="whitespace-nowrap px-5 py-4">Customer</th>
                  <th className="whitespace-nowrap px-5 py-4">Amount</th>
                  <th className="whitespace-nowrap px-5 py-4">Payment</th>
                  <th className="whitespace-nowrap px-5 py-4">
                    Transaction ID
                  </th>
                  <th className="whitespace-nowrap px-5 py-4">Order Status</th>
                  <th className="whitespace-nowrap px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="align-top transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-gray-900">
                        #{order.order_number || order.id}
                      </p>
                      <p className="mt-1 whitespace-nowrap text-xs text-gray-500">
                        {formatDate(order.created_at)}
                      </p>
                    </td>

                    <td className="max-w-56 px-5 py-4">
                      <p className="break-words font-medium text-gray-900">
                        {order.customer_name || "N/A"}
                      </p>
                      <p className="break-all text-gray-500">
                        {order.phone || "N/A"}
                      </p>
                      <p className="mt-1 break-words text-xs text-gray-500">
                        {order.district || ""}, {order.upazila || ""}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                      ৳{Number(order.total_amount || 0).toLocaleString("en-BD")}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium">
                        {order.payment_method?.toUpperCase() || "N/A"}
                      </p>

                      <span
                        className={`mt-1 inline-block whitespace-nowrap rounded-full px-2 py-1 text-xs font-medium ${
                          order.payment_status === "verified"
                            ? "bg-green-100 text-green-700"
                            : order.payment_status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {PAYMENT_LABELS[order.payment_status] ||
                          order.payment_status ||
                          "N/A"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="max-w-36 break-all text-gray-700">
                        {order.transaction_id || "Not provided"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={order.order_status || "pending"}
                        disabled={updatingId !== null}
                        onChange={(event) =>
                          updateOrder(order.id, {
                            order_status: event.target.value,
                          })
                        }
                        aria-label={`Order status for ${order.order_number || order.id}`}
                        className="max-w-full rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs outline-none transition focus:border-green-600 disabled:opacity-50"
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex min-w-36 flex-col gap-2">
                        <button
                          type="button"
                          disabled={
                            updatingId !== null ||
                            order.payment_status === "verified"
                          }
                          onClick={() =>
                            updateOrder(order.id, {
                              payment_status: "verified",
                              order_status: "confirmed",
                            })
                          }
                          className="flex items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-green-700 px-3 py-2 text-xs font-medium text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <CheckCircle size={14} />
                          Verify Payment
                        </button>

                        <button
                          type="button"
                          disabled={
                            updatingId !== null ||
                            order.payment_status === "rejected"
                          }
                          onClick={() =>
                            updateOrder(order.id, {
                              payment_status: "rejected",
                              order_status: "cancelled",
                            })
                          }
                          className="flex items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <XCircle size={14} />
                          Reject Payment
                        </button>

                        {updatingId === order.id && (
                          <span className="text-center text-xs text-gray-500">
                            Updating...
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminOrders;
