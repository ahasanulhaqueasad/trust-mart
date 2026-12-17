import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  MessageCircle,
  ShoppingCart,
  ChevronRight,
  Phone,
} from "lucide-react";

import { useCart } from "../../context/useCart";
import { supabase } from "../../lib/supabase";

const DEFAULT_SETTINGS = {
  store_name: "Trust Mart",
  logo_url: "/images/logo.png",
  support_phone: "01838041204",
  whatsapp_number: "01838041204",
};

const getWhatsAppLink = (number) => {
  const digits = String(number || "").replace(/\D/g, "");

  if (!digits) return "https://wa.me/8801838041204";

  const internationalNumber = digits.startsWith("0") ? `88${digits}` : digits;

  return `https://wa.me/${internationalNumber}`;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const { cartCount } = useCart();

  const navLinks = [
    { name: "হোম", path: "/" },
    { name: "পণ্যসমূহ", path: "/products" },
    { name: "আমাদের সম্পর্কে", path: "/about" },
    { name: "পাইকারি", path: "/paikari" },
    { name: "পণ্যের উৎস", path: "/source-information" },
    { name: "যোগাযোগ", path: "/contact" },
  ];

  useEffect(() => {
    let isMounted = true;

    const fetchSettings = async () => {
      const { data, error } = await supabase
        .from("store_settings")
        .select("store_name, logo_url, support_phone, whatsapp_number")
        .eq("id", true)
        .maybeSingle();

      if (error) {
        console.error("Navbar settings load error:", error);
        return;
      }

      if (isMounted && data) {
        setSettings({
          store_name: data.store_name || DEFAULT_SETTINGS.store_name,
          logo_url: data.logo_url || DEFAULT_SETTINGS.logo_url,
          support_phone: data.support_phone || DEFAULT_SETTINGS.support_phone,
          whatsapp_number:
            data.whatsapp_number ||
            data.support_phone ||
            DEFAULT_SETTINGS.whatsapp_number,
        });
      }
    };

    fetchSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const safeCartCount = Math.max(0, Number(cartCount) || 0);
  const displayedCartCount = safeCartCount > 99 ? "99+" : safeCartCount;

  const whatsappLink = getWhatsAppLink(settings.whatsapp_number);

  const phoneDigits = String(settings.support_phone || "").replace(/\D/g, "");

  const phoneLink = phoneDigits
    ? `tel:${
        phoneDigits.startsWith("0") ? `+88${phoneDigits}` : `+${phoneDigits}`
      }`
    : null;

  const desktopLinkClass = ({ isActive }) =>
    `relative flex h-full items-center whitespace-nowrap px-1 text-sm font-bold transition-colors duration-200 ${
      isActive ? "text-[#efc66f]" : "text-white/90 hover:text-[#efc66f]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-[#efc66f]/15 text-[#efc66f]"
        : "text-white/90 hover:bg-white/10 hover:text-[#efc66f]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#efc66f]/20 bg-gradient-to-r from-[#102e20] via-[#173f2b] to-[#102e20] shadow-[0_4px_25px_rgba(0,0,0,0.18)]">
      <nav aria-label="প্রধান নেভিগেশন">
        <div className="container mx-auto w-full min-w-0 px-3 sm:px-4 lg:px-8">
          <div className="flex h-[68px] items-center justify-between gap-2 sm:h-[76px] sm:gap-4 lg:h-[84px]">
            {/* Brand Logo */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex min-w-0 shrink items-center"
              aria-label={`${settings.store_name} হোমপেজে যান`}
            >
              <img
                src={settings.logo_url}
                alt={`${settings.store_name} Logo`}
                title={settings.store_name}
                width="288"
                height="48"
                fetchPriority="high"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = DEFAULT_SETTINGS.logo_url;
                }}
                className="h-10 w-36 max-w-full object-contain object-left sm:h-12 sm:w-56"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden h-full items-center gap-3 lg:flex xl:gap-7">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={desktopLinkClass}
                >
                  {({ isActive }) => (
                    <>
                      {link.name}

                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute -bottom-[1px] left-0 right-0 h-[3px] rounded-full bg-[#efc66f]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden shrink-0 items-center gap-3 lg:flex">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp-এ যোগাযোগ করুন"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#efc66f]/40 bg-[#efc66f] px-3 text-sm font-bold text-[#173f2b] shadow-sm transition-colors duration-300 hover:bg-white xl:px-4"
              >
                <MessageCircle size={17} aria-hidden="true" />
                WhatsApp
              </motion.a>

              <Link
                to="/cart"
                aria-label={`শপিং কার্ট, ${safeCartCount}টি পণ্য`}
                className="group relative inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#efc66f]/30 bg-white/10 px-3 text-sm font-bold text-white transition-all duration-300 hover:border-[#efc66f] hover:bg-[#efc66f] hover:text-[#173f2b] xl:px-4"
              >
                <ShoppingCart
                  size={19}
                  className="transition-transform group-hover:scale-110"
                  aria-hidden="true"
                />

                <span>কার্ট</span>

                <span className="flex min-w-5 items-center justify-center rounded-full bg-[#efc66f] px-1.5 py-0.5 text-[11px] font-extrabold text-[#173f2b] group-hover:bg-[#173f2b] group-hover:text-white">
                  {displayedCartCount}
                </span>
              </Link>
            </div>

            {/* Mobile Actions */}
            <div className="flex shrink-0 items-center gap-2 lg:hidden">
              <Link
                to="/cart"
                onClick={closeMenu}
                aria-label={`শপিং কার্ট, ${safeCartCount}টি পণ্য`}
                className="relative flex h-10 items-center gap-2 rounded-full border border-[#efc66f]/30 bg-white/10 px-3 text-white transition hover:bg-[#efc66f] hover:text-[#173f2b]"
              >
                <ShoppingCart size={19} aria-hidden="true" />

                <span className="text-xs font-bold">{displayedCartCount}</span>
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-[#efc66f] hover:text-[#173f2b]"
                aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? <X size={23} /> : <Menu size={23} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                id="mobile-navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden lg:hidden"
              >
                <div className="border-t border-white/10 py-4">
                  <div className="mb-3 px-4">
                    <p className="text-xs font-bold uppercase tracking-[2px] text-[#efc66f]/80">
                      প্রধান মেনু
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/"}
                        onClick={closeMenu}
                        className={mobileLinkClass}
                      >
                        {({ isActive }) => (
                          <>
                            <span>{link.name}</span>

                            <ChevronRight
                              size={17}
                              className={
                                isActive ? "text-[#efc66f]" : "text-white/40"
                              }
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </NavLink>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 px-2">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp-এ যোগাযোগ করুন"
                      className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#efc66f] px-3 text-center font-bold text-[#173f2b] transition hover:bg-white"
                    >
                      <MessageCircle size={19} aria-hidden="true" />
                      WhatsApp-এ যোগাযোগ করুন
                    </a>

                    {phoneLink && (
                      <a
                        href={phoneLink}
                        aria-label={`${settings.support_phone} নম্বরে ফোন করুন`}
                        className="flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 font-semibold text-white transition hover:border-[#efc66f] hover:text-[#efc66f]"
                      >
                        <Phone size={18} aria-hidden="true" />
                        <span className="break-all">
                          {settings.support_phone}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
