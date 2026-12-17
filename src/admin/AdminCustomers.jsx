import { useCallback, useEffect, useState } from "react";
import {
  Search,
  Users,
  ShoppingBag,
  RefreshCw,
  UserRound,
  Mail,
  Phone,
  MapPin,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const formatPrice = (amount) =>
  `৳${Number(amount || 0).toLocaleString("en-BD")}`;

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error: queryError } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (queryError) throw queryError;

      const customerMap = new Map();

      (data || []).forEach((order) => {
        const name =
          order.customer_name ||
          order.full_name ||
          order.name ||
          "Unknown Customer";

        const phone = order.phone || order.customer_phone || order.mobile || "";

        const email = order.email || order.customer_email || "";

        const address =
          order.address ||
          order.customer_address ||
          order.delivery_address ||
          "";

        const key = phone || email || `${name}-${address}`;

        if (!customerMap.has(key)) {
          customerMap.set(key, {
            id: key,
            name,
            phone,
            email,
            address,
            totalOrders: 0,
            totalSpent: 0,
            lastOrder: order.created_at,
          });
        }

        const customer = customerMap.get(key);

        customer.totalOrders += 1;

        customer.totalSpent += Number(
          order.total_amount ??
            order.total ??
            order.grand_total ??
            order.amount ??
            0,
        );
      });

      setCustomers(Array.from(customerMap.values()));
    } catch (err) {
      console.error("Customers fetch error:", err);
      setError(err.message || "কাস্টমার তথ্য লোড করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (active) {
        loadCustomers();
      }
    });

    return () => {
      active = false;
    };
  }, [loadCustomers]);

  const handleRefresh = () => {
    loadCustomers();
  };

  const filteredCustomers = customers.filter((customer) => {
    const keyword = search.trim().toLowerCase();

    return (
      customer.name.toLowerCase().includes(keyword) ||
      customer.phone.toLowerCase().includes(keyword) ||
      customer.email.toLowerCase().includes(keyword)
    );
  });

  const totalOrders = customers.reduce(
    (sum, customer) => sum + customer.totalOrders,
    0,
  );

  const totalRevenue = customers.reduce(
    (sum, customer) => sum + customer.totalSpent,
    0,
  );

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Customers</h2>

          <p className="mt-1 text-sm text-gray-500">
            আপনার স্টোরের সকল কাস্টমারের তথ্য পরিচালনা করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123d32] px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        <StatCard
          title="Total Customers"
          value={customers.length}
          icon={Users}
        />

        <StatCard title="Total Orders" value={totalOrders} icon={ShoppingBag} />

        <StatCard
          title="Total Order Value"
          value={formatPrice(totalRevenue)}
          icon={ShoppingBag}
        />
      </div>

      {/* Customer List */}
      <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <h3 className="text-base font-bold text-gray-900 sm:text-lg">
              Customer List
            </h3>

            <p className="text-sm text-gray-500">
              মোট {filteredCustomers.length} জন কাস্টমার
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="নাম, ফোন বা ইমেইল দিয়ে খুঁজুন..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
            />
          </div>
        </div>

        {error ? (
          <div className="flex items-start gap-3 p-6 text-red-600">
            <AlertCircle size={20} />

            <div>
              <p className="font-semibold">Data loading failed</p>

              <p className="mt-1 text-sm">{error}</p>

              <button
                type="button"
                onClick={handleRefresh}
                className="mt-3 text-sm font-semibold underline"
              >
                Try again
              </button>
            </div>
          </div>
        ) : loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-gray-500">
            <LoaderCircle size={24} className="animate-spin" />
            <span>কাস্টমার তথ্য লোড হচ্ছে...</span>
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <div className="mb-3 rounded-full bg-gray-100 p-4 text-gray-400">
              <Users size={30} />
            </div>

            <h4 className="font-semibold text-gray-800">
              কোনো কাস্টমার পাওয়া যায়নি
            </h4>

            <p className="mt-1 text-sm text-gray-500">
              অর্ডার আসলে কাস্টমারের তথ্য এখানে দেখা যাবে।
            </p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Address</th>
                  <th className="px-5 py-4 text-center">Orders</th>
                  <th className="px-5 py-4">Total Spent</th>
                  <th className="px-5 py-4">Last Order</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="align-top transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                          <UserRound size={19} />
                        </div>

                        <span className="break-words font-semibold text-gray-800">
                          {customer.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        {customer.phone && (
                          <p className="flex items-center gap-2 break-all text-gray-700">
                            <Phone size={14} />
                            {customer.phone}
                          </p>
                        )}

                        {customer.email && (
                          <p className="flex items-center gap-2 break-all text-xs text-gray-500">
                            <Mail size={14} />
                            {customer.email}
                          </p>
                        )}

                        {!customer.phone && !customer.email && (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </div>
                    </td>

                    <td className="max-w-48 px-5 py-4">
                      <p className="flex items-start gap-2 text-gray-600">
                        <MapPin size={15} className="mt-0.5 shrink-0" />

                        <span className="min-w-0 break-words">
                          {customer.address || "N/A"}
                        </span>
                      </p>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <span className="rounded-lg bg-blue-50 px-3 py-1.5 font-bold text-blue-700">
                        {customer.totalOrders}
                      </span>
                    </td>

                    <td className="px-5 py-4 font-bold text-green-700">
                      {formatPrice(customer.totalSpent)}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {customer.lastOrder
                        ? new Date(customer.lastOrder).toLocaleDateString(
                            "en-BD",
                          )
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-gray-500 sm:text-sm">{title}</p>

        <h3 className="mt-2 break-words text-xl font-extrabold text-gray-900 sm:text-2xl">
          {value}
        </h3>
      </div>

      <div className="rounded-xl bg-green-50 p-3 text-green-700">
        <Icon size={23} />
      </div>
    </div>
  </div>
);

export default AdminCustomers;
