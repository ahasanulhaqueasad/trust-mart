import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Mail,
  Globe,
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

  return `https://wa.me/${digits.startsWith("0") ? `88${digits}` : digits}`;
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

  const activeLinkClass = "text-[#efc66f] font-bold";
  const inactiveLinkClass = "text-gray-300 hover:text-[#efc66f]";

  const getLinkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive ? activeLinkClass : inactiveLinkClass
    }`;

  const phoneDigits = settings.support_phone.replace(/\D/g, "");
  const phoneLink = phoneDigits
    ? `tel:${phoneDigits.startsWith("0") ? `+88${phoneDigits}` : `+${phoneDigits}`}`
    : "#";

  const whatsappLink = getWhatsAppLink(settings.whatsapp_number);

  return (
    <footer className="bg-[#123522] text-white">
      <div className="container mx-auto px-4 pt-16 pb-8 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Information */}
          <div>
            <Link
              to="/"
              className="mb-5 inline-flex items-center"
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
                className="h-12 w-64 object-contain object-left sm:w-72"
              />
            </Link>

            <p className="mb-3 text-sm font-semibold text-[#efc66f]">
              {settings.tagline}
            </p>

            <p className="text-sm leading-7 text-gray-300">
              আপনার দৈনন্দিন প্রয়োজনীয় পণ্য কেনাকাটায় সহজ ও স্বাচ্ছন্দ্যময়
              অভিজ্ঞতা দিতে আমরা প্রতিশ্রুতিবদ্ধ।
            </p>

            {/* Social Links */}
            {(settings.facebook_url || settings.instagram_url) && (
              <div className="mt-5 flex items-center gap-3">
                {settings.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook পেজ দেখুন"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#efc66f] hover:text-[#173f2b]"
                  >
                    <Globe size={19} />
                  </a>
                )}

                {settings.instagram_url && (
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram প্রোফাইল দেখুন"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#efc66f] hover:text-[#173f2b]"
                  >
                    <Globe size={19} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-[#efc66f]">
              গুরুত্বপূর্ণ লিংক
            </h3>

            <nav aria-label="গুরুত্বপূর্ণ পেজসমূহ">
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      end={link.path === "/"}
                      className={getLinkClass}
                    >
                      <span className="inline-flex items-center gap-2 text-sm">
                        <ArrowUpRight size={15} aria-hidden="true" />
                        {link.name}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-[#efc66f]">
              গ্রাহক সেবা
            </h3>

            <nav aria-label="গ্রাহক সেবা সম্পর্কিত পেজসমূহ">
              <ul className="space-y-4 text-sm">
                {supportLinks.map((link, index) => (
                  <li key={`${link.path}-${index}`}>
                    <NavLink to={link.path} className={getLinkClass}>
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-[#efc66f]">
              যোগাযোগ করুন
            </h3>

            <address className="not-italic space-y-5 text-sm text-gray-300">
              {/* Phone */}
              {settings.support_phone && (
                <div className="flex items-start gap-3">
                  <Phone
                    size={19}
                    className="shrink-0 text-[#efc66f]"
                    aria-hidden="true"
                  />

                  <div>
                    <p className="mb-1 font-medium text-white">
                      ফোন / WhatsApp
                    </p>

                    <a
                      href={phoneLink}
                      className="transition-colors hover:text-[#efc66f]"
                    >
                      {settings.support_phone}
                    </a>
                  </div>
                </div>
              )}

              {/* Email */}
              {settings.support_email && (
                <div className="flex items-start gap-3">
                  <Mail
                    size={19}
                    className="shrink-0 text-[#efc66f]"
                    aria-hidden="true"
                  />

                  <div>
                    <p className="mb-1 font-medium text-white">ইমেইল</p>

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
                <div className="flex items-start gap-3">
                  <MapPin
                    size={19}
                    className="shrink-0 text-[#efc66f]"
                    aria-hidden="true"
                  />

                  <div>
                    <p className="mb-1 font-medium text-white">আমাদের ঠিকানা</p>

                    <p className="leading-6">{settings.address}</p>
                  </div>
                </div>
              )}
            </address>

            {/* WhatsApp Button */}
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${settings.store_name}-এর সঙ্গে WhatsApp-এ যোগাযোগ করুন`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#efc66f] px-5 py-3 text-sm font-semibold text-[#173f2b] transition-colors hover:bg-white"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp-এ যোগাযোগ করুন
            </motion.a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center sm:flex-row">
          <p className="text-sm text-gray-400">
            © {currentYear} {settings.store_name}। সর্বস্বত্ব সংরক্ষিত।
          </p>

          <p className="text-sm text-gray-400">
            <span className="text-[#efc66f]">
              {settings.tagline || "বিশুদ্ধতার বিশ্বস্ত ঠিকানা"}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
