import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  MessageCircle,
  ShoppingCart,
  ChevronRight,
} from "lucide-react";

import { useCart } from "../../context/useCart";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();

  const navLinks = [
    { name: "হোম", path: "/" },
    { name: "আমাদের সম্পর্কে", path: "/about" },
    { name: "পণ্যসমূহ", path: "/products" },
    { name: "পাইকারি", path: "/paikari" },
    { name: "পণ্যের উৎস", path: "/source-information" },
    { name: "যোগাযোগ", path: "/contact" },
  ];

  const whatsappLink = "https://wa.me/8801838041204";

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const safeCartCount = Math.max(0, Number(cartCount) || 0);
  const displayedCartCount = safeCartCount > 99 ? "99+" : safeCartCount;

  const desktopLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 text-sm font-semibold transition-colors duration-200 ${
      isActive ? "text-[#176b45]" : "text-gray-600 hover:text-[#176b45]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
      isActive
        ? "bg-[#eaf5ee] text-[#176b45]"
        : "text-gray-700 hover:bg-gray-50"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav aria-label="প্রধান নেভিগেশন">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex h-[76px] items-center justify-between gap-4">
            {/* Logo */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex shrink-0 items-center"
              aria-label="Trust Mart হোমপেজে যান"
            >
              <img
                src="/images/logo.png"
                alt="Trust Mart Logo"
                title="Trust Mart"
                width="288"
                height="48"
                fetchPriority="high"
                decoding="async"
                className="h-11 w-52 object-contain object-left sm:w-64"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-5 xl:gap-7 lg:flex">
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
                          className="absolute -bottom-[27px] left-0 right-0 h-[3px] rounded-full bg-[#176b45]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-3 lg:flex">
              <Link
                to="/cart"
                aria-label={`শপিং কার্ট, ${safeCartCount}টি পণ্য`}
                className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-100 bg-gray-50 text-[#176b45] transition hover:border-[#c9e4d2] hover:bg-[#eaf5ee]"
              >
                <ShoppingCart size={20} aria-hidden="true" />
                {safeCartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                    {displayedCartCount}
                  </span>
                )}
              </Link>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp-এ যোগাযোগ করুন"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#176b45] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#105237] hover:shadow-md"
              >
                <MessageCircle size={17} />
                যোগাযোগ করুন
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                to="/cart"
                onClick={closeMenu}
                aria-label={`শপিং কার্ট, ${safeCartCount}টি পণ্য`}
                className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf5ee] text-[#176b45]"
              >
                <ShoppingCart size={21} />
                {safeCartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                    {displayedCartCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-[#176b45] transition hover:bg-[#eaf5ee]"
                aria-label={isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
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
                transition={{ duration: 0.22 }}
                className="overflow-hidden lg:hidden"
              >
                <div className="border-t border-gray-100 py-4">
                  <div className="mb-3 px-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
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
                            {link.name}
                            <ChevronRight
                              size={17}
                              className={
                                isActive ? "text-[#176b45]" : "text-gray-300"
                              }
                            />
                          </>
                        )}
                      </NavLink>
                    ))}
                  </div>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp-এ যোগাযোগ করুন"
                    className="mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#176b45] font-bold text-white transition hover:bg-[#105237]"
                  >
                    <MessageCircle size={18} />
                    WhatsApp-এ যোগাযোগ করুন
                  </a>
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
