import { Link, NavLink } from "react-router-dom";
import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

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

  return (
    <footer className="bg-[#123522] text-white">
      <div className="container mx-auto px-4 pt-16 pb-8 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Information */}
          <div>
            <Link
              to="/"
              className="mb-5 inline-flex items-center"
              aria-label="Trust Mart হোমপেজে যান"
            >
              <img
                src="/images/logo.png"
                alt="Trust Mart Logo"
                title="Trust Mart"
                width="288"
                height="48"
                loading="lazy"
                decoding="async"
                className="h-12 w-64 object-contain object-left sm:w-72"
              />
            </Link>

            <p className="text-sm leading-7 text-gray-300">
              আপনার দৈনন্দিন প্রয়োজনীয় পণ্য কেনাকাটায় সহজ ও স্বাচ্ছন্দ্যময়
              অভিজ্ঞতা দিতে আমরা প্রতিশ্রুতিবদ্ধ।
            </p>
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
              <div className="flex items-start gap-3">
                <Phone
                  size={19}
                  className="shrink-0 text-[#efc66f]"
                  aria-hidden="true"
                />

                <div>
                  <p className="mb-1 font-medium text-white">ফোন / WhatsApp</p>

                  <a
                    href="tel:+8801838041204"
                    className="transition-colors hover:text-[#efc66f]"
                    aria-label="01838041204 নম্বরে ফোন করুন"
                  >
                    01838041204
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="shrink-0 text-[#efc66f]"
                  aria-hidden="true"
                />

                <div>
                  <p className="mb-1 font-medium text-white">আমাদের ঠিকানা</p>

                  <p>ঠিকানা জানতে যোগাযোগ করুন।</p>
                </div>
              </div>
            </address>

            {/* WhatsApp Button */}
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="https://wa.me/8801838041204"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Trust Mart-এর সঙ্গে WhatsApp-এ যোগাযোগ করুন"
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
            © {currentYear} ট্রাস্ট মার্ট। সর্বস্বত্ব সংরক্ষিত।
          </p>

          <p className="text-sm text-gray-400">
            <span className="text-[#efc66f]">বিশুদ্ধতার বিশ্বস্ত ঠিকানা</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
