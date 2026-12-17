import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Mail,
  Globe,
  Sparkles,
  Heart,
} from "lucide-react";
import { motion } from "motion/react";

import { supabase } from "../../lib/supabase";

const DEFAULT_SETTINGS = {
  store_name: "Trust Mart",
  tagline: "বিশুদ্ধতার বিশ্বস্ত ঠিকানা",
  support_phone: "01838041204",
  whatsapp_number: "01838041204",
  support_email: "",
  address: "ঠিকানা জানতে যোগাযোগ করুন।",
  logo_url: "/images/logo.png",
  facebook_url: "",
  instagram_url: "",
};

const getWhatsAppLink = (number) => {
  const digits = String(number || "").replace(/\D/g, "");

  if (!digits) return "https://wa.me/8801838041204";

  const formattedNumber = digits.startsWith("0") ? `88${digits}` : digits;

  return `https://wa.me/${formattedNumber}`;
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  useEffect(() => {
    let isMounted = true;

    const fetchSettings = async () => {
      const { data, error } = await supabase
        .from("store_settings")
        .select(
          "store_name, tagline, support_phone, whatsapp_number, support_email, address, logo_url, facebook_url, instagram_url",
        )
        .eq("id", true)
        .maybeSingle();

      if (error) {
        console.error("Footer settings load error:", error);
        return;
      }

      if (isMounted && data) {
        setSettings({
          store_name: data.store_name || DEFAULT_SETTINGS.store_name,
          tagline: data.tagline || DEFAULT_SETTINGS.tagline,
          support_phone: data.support_phone || DEFAULT_SETTINGS.support_phone,
          whatsapp_number:
            data.whatsapp_number ||
            data.support_phone ||
            DEFAULT_SETTINGS.whatsapp_number,
          support_email: data.support_email || "",
          address: data.address || DEFAULT_SETTINGS.address,
          logo_url: data.logo_url || DEFAULT_SETTINGS.logo_url,
          facebook_url: data.facebook_url || "",
          instagram_url: data.instagram_url || "",
        });
      }
    };

    fetchSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  const quickLinks = [
    { name: "হোম", path: "/" },
    { name: "আমাদের সম্পর্কে", path: "/about" },
    { name: "পণ্যসমূহ", path: "/products" },
    { name: "যোগাযোগ", path: "/contact" },
  ];

  const supportLinks = [
    { name: "মান সম্পর্কে তথ্য", path: "/quality-assurance" },
    { name: "পণ্য প্যাকেজিং", path: "/careful-packaging" },
    { name: "পণ্যের উৎস", path: "/source-information" },
    { name: "সরাসরি যোগাযোগ", path: "/contact" },
  ];

  const activeLinkClass = "font-bold text-[#efc66f]";
  const inactiveLinkClass = "text-gray-300 hover:text-[#efc66f]";

  const getLinkClass = ({ isActive }) =>
    `group inline-flex items-center transition-all duration-300 hover:translate-x-1 ${
      isActive ? activeLinkClass : inactiveLinkClass
    }`;

  const phoneDigits = String(settings.support_phone || "").replace(/\D/g, "");

  const phoneLink = phoneDigits
    ? `tel:${
        phoneDigits.startsWith("0") ? `+88${phoneDigits}` : `+${phoneDigits}`
      }`
    : null;

  const whatsappLink = getWhatsAppLink(settings.whatsapp_number);

  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-br from-[#102e20] via-[#173f2b] to-[#0d281b] text-white">
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[50px] border-[#efc66f]/5"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#efc66f]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto w-full min-w-0 px-4 pb-8 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:gap-10">
          {/* Brand Information */}
          <div className="min-w-0">
            <Link
              to="/"
              className="mb-6 inline-flex max-w-full items-center rounded-xl"
              aria-label={`${settings.store_name} হোমপেজে যান`}
            >
              <img
                src={settings.logo_url}
                alt={`${settings.store_name} Logo`}
                title={settings.store_name}
                width="288"
                height="48"
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = DEFAULT_SETTINGS.logo_url;
                }}
                className="h-12 w-56 max-w-full object-contain object-left sm:w-72"
              />
            </Link>

            <p className="mb-4 inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-[#efc66f]">
              <Sparkles size={15} aria-hidden="true" />
              {settings.tagline}
            </p>

            <p className="max-w-xs text-sm leading-8 text-gray-300">
              আপনার দৈনন্দিন প্রয়োজনীয় পণ্য কেনাকাটায় সহজ ও স্বাচ্ছন্দ্যময়
              অভিজ্ঞতা দিতে আমরা প্রতিশ্রুতিবদ্ধ।
            </p>

            {/* Social Links */}
            {(settings.facebook_url || settings.instagram_url) && (
              <div className="mt-7">
                <p className="mb-3 text-sm font-semibold text-white">
                  আমাদের সোশ্যাল মিডিয়া
                </p>

                <div className="flex items-center gap-3">
                  {settings.facebook_url && (
                    <motion.a
                      whileHover={{ y: -4 }}
                      href={settings.facebook_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook পেজ দেখুন"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-300 hover:border-[#efc66f] hover:bg-[#efc66f] hover:text-[#173f2b]"
                    >
                      <Globe size={19} aria-hidden="true" />
                    </motion.a>
                  )}

                  {settings.instagram_url && (
                    <motion.a
                      whileHover={{ y: -4 }}
                      href={settings.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram প্রোফাইল দেখুন"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-300 hover:border-[#efc66f] hover:bg-[#efc66f] hover:text-[#173f2b]"
                    >
                      <Globe size={19} aria-hidden="true" />
                    </motion.a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="min-w-0">
            <h3 className="mb-7 text-lg font-bold text-[#efc66f]">
              গুরুত্বপূর্ণ লিংক
            </h3>

            <div className="mb-5 h-0.5 w-12 rounded-full bg-[#efc66f]" />

            <nav aria-label="গুরুত্বপূর্ণ পেজসমূহ">
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      end={link.path === "/"}
                      className={getLinkClass}
                    >
                      <span className="inline-flex items-center gap-2 text-sm">
                        <ArrowUpRight
                          size={15}
                          className="text-[#efc66f]/70 transition-colors group-hover:text-[#efc66f]"
                          aria-hidden="true"
                        />
                        {link.name}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Customer Support */}
          <div className="min-w-0">
            <h3 className="mb-7 text-lg font-bold text-[#efc66f]">
              গ্রাহক সেবা
            </h3>

            <div className="mb-5 h-0.5 w-12 rounded-full bg-[#efc66f]" />

            <nav aria-label="গ্রাহক সেবা সম্পর্কিত পেজসমূহ">
              <ul className="space-y-4 text-sm">
                {supportLinks.map((link, index) => (
                  <li key={`${link.path}-${index}`}>
                    <NavLink to={link.path} className={getLinkClass}>
                      <ArrowUpRight
                        size={15}
                        className="mr-2 shrink-0 text-[#efc66f]/70"
                        aria-hidden="true"
                      />
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Information */}
          <div className="min-w-0">
            <h3 className="mb-7 text-lg font-bold text-[#efc66f]">
              যোগাযোগ করুন
            </h3>

            <div className="mb-5 h-0.5 w-12 rounded-full bg-[#efc66f]" />

            <address className="space-y-6 text-sm not-italic text-gray-300">
              {/* Phone */}
              {settings.support_phone && (
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#efc66f]/20 bg-[#efc66f]/10">
                    <Phone
                      size={18}
                      className="text-[#efc66f]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0 pt-1">
                    <p className="mb-1 font-semibold text-white">
                      ফোন / WhatsApp
                    </p>

                    {phoneLink ? (
                      <a
                        href={phoneLink}
                        className="break-all transition-colors hover:text-[#efc66f]"
                      >
                        {settings.support_phone}
                      </a>
                    ) : (
                      <p>{settings.support_phone}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Email */}
              {settings.support_email && (
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#efc66f]/20 bg-[#efc66f]/10">
                    <Mail
                      size={18}
                      className="text-[#efc66f]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0 pt-1">
                    <p className="mb-1 font-semibold text-white">ইমেইল</p>

                    <a
                      href={`mailto:${settings.support_email}`}
                      className="break-all transition-colors hover:text-[#efc66f]"
                    >
                      {settings.support_email}
                    </a>
                  </div>
                </div>
              )}

              {/* Address */}
              {settings.address && (
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#efc66f]/20 bg-[#efc66f]/10">
                    <MapPin
                      size={18}
                      className="text-[#efc66f]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0 pt-1">
                    <p className="mb-1 font-semibold text-white">
                      আমাদের ঠিকানা
                    </p>

                    <p className="break-words leading-6">{settings.address}</p>
                  </div>
                </div>
              )}
            </address>

            {/* WhatsApp Button */}
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${settings.store_name}-এর সঙ্গে WhatsApp-এ যোগাযোগ করুন`}
              className="mt-7 inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-[#efc66f] px-5 py-3 text-center text-sm font-bold text-[#173f2b] shadow-lg shadow-black/10 transition-colors duration-300 hover:bg-white"
            >
              <MessageCircle
                size={18}
                className="shrink-0"
                aria-hidden="true"
              />
              WhatsApp-এ যোগাযোগ করুন
            </motion.a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/15 pt-7 sm:mt-14">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm leading-6 text-gray-400">
              © {currentYear} {settings.store_name}। সর্বস্বত্ব সংরক্ষিত।
            </p>

            <p className="inline-flex flex-wrap items-center justify-center gap-2 text-center text-sm text-gray-400 sm:text-right">
              {settings.tagline || "বিশুদ্ধতার বিশ্বস্ত ঠিকানা"}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-1 text-center text-xs text-gray-500">
            Made with
            <Heart
              size={13}
              className="fill-[#efc66f] text-[#efc66f]"
              aria-label="ভালোবাসা"
            />
            for our customers
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
