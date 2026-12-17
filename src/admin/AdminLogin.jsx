import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  LockKeyhole,
  Mail,
  LoaderCircle,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { supabase } from "../lib/supabase";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        throw new Error("Email অথবা Password সঠিক নয়।");
      }

      if (!data.user) {
        throw new Error("User information পাওয়া যায়নি।");
      }

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (adminError) {
        console.error("Admin verification failed:", adminError.message);
        await supabase.auth.signOut();
        throw new Error("Admin permission যাচাই করা যায়নি।");
      }

      if (!admin) {
        await supabase.auth.signOut();
        throw new Error("আপনার Admin Access নেই।");
      }

      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "Login করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f6f1] px-3 py-6 sm:px-4 sm:py-8 md:px-8">
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#173f2b]/10 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-40 -right-32 h-80 w-80 rounded-full bg-[#efc66f]/20 blur-3xl sm:h-[450px] sm:w-[450px]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:rounded-[28px] lg:grid-cols-2"
      >
        {/* Left Welcome Section */}
        <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#173f2b] p-12 text-white lg:flex xl:p-16">
          {/* Decorative Circles */}
          <div
            className="absolute -right-28 -top-28 h-80 w-80 rounded-full border border-white/10"
            aria-hidden="true"
          />

          <div
            className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10"
            aria-hidden="true"
          />

          <div
            className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-[#efc66f]/10 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#efc66f] text-[#173f2b]">
                <ShoppingBag size={25} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-wide">
                  TRUST MART
                </h2>
                <p className="text-xs tracking-[3px] text-[#efc66f]">
                  PURE TRUST, BETTER LIFE
                </p>
              </div>
            </Link>
          </div>

          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#efc66f]/30 bg-white/5 px-4 py-2 text-sm text-[#efc66f]">
              <Sparkles size={16} />
              Admin Control Center
            </div>

            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
              Welcome to
              <span className="mt-2 block text-[#efc66f]">
                Trust Mart Admin
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-gray-300">
              আপনার অনলাইন ব্যবসার প্রতিটি কার্যক্রম পরিচালনা করুন একটি নিরাপদ ও
              সহজ Admin Dashboard থেকে।
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Product Management",
                "Order Management",
                "Business Dashboard",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#efc66f]/15 text-[#efc66f]">
                    <CheckCircle2 size={17} />
                  </div>
                  <span className="text-sm font-medium text-gray-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 border-t border-white/10 pt-6">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Trust Mart. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Login Section */}
        <div className="flex min-w-0 items-center justify-center px-4 py-8 sm:px-12 sm:py-12 lg:px-14">
          <div className="w-full min-w-0 max-w-md">
            {/* Mobile Logo */}
            <div className="mb-8 text-center sm:mb-10 lg:hidden">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173f2b] text-[#efc66f] shadow-lg sm:h-16 sm:w-16">
                <ShoppingBag size={30} />
              </div>

              <h2 className="text-xl font-extrabold text-[#173f2b] sm:text-2xl">
                TRUST MART
              </h2>

              <p className="mt-1 text-xs tracking-[3px] text-gray-500">
                PURE TRUST, BETTER LIFE
              </p>
            </div>

            {/* Login Heading */}
            <div className="mb-7 sm:mb-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173f2b]/10 text-[#173f2b] sm:h-14 sm:w-14">
                <ShieldCheck size={30} />
              </div>

              <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#b58a36] sm:text-sm">
                Secure Administration
              </p>

              <h1 className="text-2xl font-extrabold text-gray-900 sm:text-4xl">
                Admin Login
              </h1>

              <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
                আপনার Admin Account-এ প্রবেশ করতে Email ও Password দিন।
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                aria-live="polite"
                className="mb-6 break-words rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </motion.div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Email Address
                </label>

                <div className="group relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#173f2b]"
                    aria-hidden="true"
                  />

                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    disabled={loading}
                    className="w-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#173f2b] focus:bg-white focus:ring-4 focus:ring-[#173f2b]/10 disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-base"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="admin-password"
                    className="text-sm font-semibold text-gray-700"
                  >
                    Password
                  </label>
                </div>

                <div className="group relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#173f2b]"
                    aria-hidden="true"
                  />

                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    disabled={loading}
                    className="w-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#173f2b] focus:bg-white focus:ring-4 focus:ring-[#173f2b]/10 disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-base"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    disabled={loading}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#173f2b] disabled:cursor-not-allowed"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#173f2b] px-3 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-[#173f2b]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d5638] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:gap-3 sm:py-4 sm:text-base"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={21} className="shrink-0 animate-spin" />
                    যাচাই করা হচ্ছে...
                  </>
                ) : (
                  <>
                    <span>Admin Panel-এ প্রবেশ করুন</span>
                    <ArrowRight
                      size={19}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Security Notice */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#173f2b]/10 bg-[#f5f6ef] p-3 sm:mt-7 sm:p-4">
              <ShieldCheck
                size={21}
                className="mt-0.5 shrink-0 text-[#173f2b]"
              />

              <p className="text-xs leading-6 text-gray-600">
                এই প্যানেলটি শুধুমাত্র অনুমোদিত Admin-দের জন্য। আপনার Login
                Information অন্য কারও সঙ্গে শেয়ার করবেন না।
              </p>
            </div>

            {/* Back to Website */}
            <div className="mt-7 text-center sm:mt-8">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#173f2b]"
              >
                <ArrowLeft size={17} />
                Back to Trust Mart
              </Link>
            </div>

            {/* Mobile Footer */}
            <p className="mt-7 text-center text-xs text-gray-400 sm:mt-8 lg:hidden">
              © {new Date().getFullYear()} Trust Mart. All rights reserved.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
