import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Tags,
  CreditCard,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Store,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    title: "Products",
    path: "/admin/products",
    icon: Package,
  },
  {
    title: "Orders",
    path: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    title: "Customers",
    path: "/admin/customers",
    icon: Users,
    disabled: true,
  },
  {
    title: "Categories",
    path: "/admin/categories",
    icon: Tags,
    disabled: true,
  },
  {
    title: "Payments",
    path: "/admin/payments",
    icon: CreditCard,
    disabled: true,
  },
  {
    title: "Reviews",
    path: "/admin/reviews",
    icon: MessageSquare,
    disabled: true,
  },
  {
    title: "Settings",
    path: "/admin/settings",
    icon: Settings,
    disabled: true,
  },
];

const AdminDashboard = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const currentPage =
    menuItems.find(
      (item) =>
        !item.disabled &&
        (item.end
          ? location.pathname === item.path
          : location.pathname.startsWith(item.path)),
    )?.title || "Admin Panel";

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      alert(error.message || "Logout করতে সমস্যা হয়েছে।");
    } finally {
      setLoggingOut(false);
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white">
          <img
            src="/images/logo.png"
            alt="Trust Mart Logo"
            className="h-full w-full object-contain"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-extrabold tracking-wide text-white">
            TRUST MART
          </h2>
          <p className="text-xs text-green-200">Admin Dashboard</p>
        </div>

        <button
          type="button"
          onClick={closeMobileMenu}
          className="rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>

      {/* Admin Profile */}
      <div className="mx-4 mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/20 text-green-300">
          <ShieldCheck size={21} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">Administrator</p>
          <p className="text-xs text-green-200">Manage your store</p>
        </div>

        <span className="ml-auto h-2 w-2 rounded-full bg-green-400" />
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[2px] text-green-300/60">
          Main Menu
        </p>

        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;

            if (item.disabled) {
              return (
                <div
                  key={item.title}
                  className="flex cursor-not-allowed items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/35"
                  title="Coming soon"
                >
                  <Icon size={19} />

                  <span className="flex-1 font-medium">{item.title}</span>

                  <span className="rounded-md bg-white/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-white/40">
                    Soon
                  </span>
                </div>
              );
            }

            return (
              <NavLink
                key={item.title}
                to={item.path}
                end={item.end}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-green-500 font-semibold text-white shadow-lg shadow-green-950/20"
                      : "text-green-100/75 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />

                <span className="flex-1 font-medium">{item.title}</span>

                <ChevronRight
                  size={16}
                  className="opacity-0 transition-opacity group-hover:opacity-70"
                />
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Bottom */}
      <div className="border-t border-white/10 p-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-green-100/80 transition hover:bg-white/10 hover:text-white"
        >
          <Store size={19} />
          <span className="flex-1 font-medium">Visit Website</span>
          <ExternalLink size={15} />
        </a>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/10 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut size={19} />
          {loggingOut ? "Logging out..." : "Logout"}
        </button>

        <p className="mt-4 text-center text-[10px] text-green-200/40">
          Trust Mart Admin Panel © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 bg-[#123d32] md:block">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 md:hidden"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-[60] w-72 max-w-[85vw] bg-[#123d32] shadow-2xl transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        {sidebarContent}
      </aside>

      {/* Main Content Area */}
      <div className="min-h-screen md:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-gray-200 p-2 text-gray-700 transition hover:bg-gray-100 md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-lg font-bold text-gray-800 sm:text-xl">
                  {currentPage}
                </h1>
              </div>

              <p className="hidden text-xs text-gray-500 sm:block">
                Welcome to your store management panel.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-gray-800">Trust Mart</p>
              <p className="text-xs text-gray-500">Store Administrator</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#123d32] text-sm font-bold text-white">
              TM
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-80px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
