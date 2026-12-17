import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  Phone,
  ArrowRight,
  Headset,
  Sparkles,
} from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f6ef] py-14 sm:py-16 lg:py-24">
      {/* Decorative Background */}
      <div
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#d9bd78]/15 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#1d5638]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-2xl border border-[#d9bd78]/40 bg-white shadow-2xl shadow-[#173f2b]/10 sm:rounded-[2rem]"
        >
          {/* Decorative Shapes */}
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#efc66f]/20 blur-3xl"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#1d5638]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid min-w-0 grid-cols-1 items-center gap-8 p-5 sm:gap-10 sm:p-8 md:gap-12 md:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
            {/* Content */}
            <div className="min-w-0">
              <span className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#d9bd78]/40 bg-[#f5f6ef] px-3 py-2 text-xs font-semibold text-[#173f2b] sm:mb-6 sm:px-4 sm:text-sm">
                <Headset size={17} className="shrink-0" aria-hidden="true" />
                আমরা আছি আপনার পাশে
              </span>

              <h2 className="text-2xl font-bold leading-tight text-[#173f2b] sm:text-3xl md:text-4xl lg:text-5xl">
                আপনার প্রয়োজনের
                <span className="mt-2 block text-[#b58a35]">
                  সমাধানে যোগাযোগ করুন
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
                পণ্য সম্পর্কে জানতে, মূল্য জিজ্ঞাসা করতে অথবা অর্ডার দিতে আমাদের
                সঙ্গে সরাসরি যোগাযোগ করুন। আপনার প্রশ্নের উত্তর দিতে আমরা
                আগ্রহী।
              </p>

              {/* Contact Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
                <motion.a
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  href="https://wa.me/8801838041204"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Trust Mart-এর সঙ্গে WhatsApp-এ যোগাযোগ করুন (নতুন ট্যাবে খুলবে)"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#173f2b] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#173f2b]/15 transition-colors duration-300 hover:bg-[#1d5638] sm:w-auto sm:px-7 sm:py-4 sm:text-base"
                >
                  <MessageCircle
                    size={19}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  WhatsApp-এ যোগাযোগ
                </motion.a>

                <Link
                  to="/contact"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-[#173f2b] px-5 py-3.5 text-sm font-semibold text-[#173f2b] transition-all duration-300 hover:-translate-y-1 hover:bg-[#173f2b] hover:text-white sm:w-auto sm:px-7 sm:py-4 sm:text-base"
                >
                  বিস্তারিত জানুন
                  <ArrowRight
                    size={18}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Small Trust Message */}
              <div className="mt-6 flex items-start gap-2 text-xs font-medium text-gray-500 sm:mt-8 sm:items-center sm:text-sm">
                <Sparkles
                  size={17}
                  className="mt-0.5 shrink-0 text-[#b58a35] sm:mt-0"
                  aria-hidden="true"
                />
                <span>আপনার সন্তুষ্টিই আমাদের অগ্রাধিকার।</span>
              </div>
            </div>

            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="relative min-w-0 overflow-hidden rounded-2xl border border-[#efc66f]/20 bg-gradient-to-br from-[#173f2b] via-[#1d5638] to-[#102e20] p-5 text-white shadow-xl sm:rounded-[2rem] sm:p-8 md:p-10"
            >
              {/* Card Decorations */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#efc66f]/10 blur-2xl"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-white/5 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10 min-w-0">
                <div
                  className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#efc66f]/40 bg-[#efc66f] shadow-lg shadow-black/10 sm:mb-7 sm:h-16 sm:w-16"
                  aria-hidden="true"
                >
                  <Phone size={30} className="text-[#173f2b]" />
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#efc66f] sm:text-sm">
                  সরাসরি যোগাযোগ
                </p>

                <h3 className="mb-4 text-2xl font-bold sm:mb-5 sm:text-3xl">
                  Trust Mart
                </h3>

                <p className="mb-6 max-w-sm text-sm leading-7 text-gray-200 sm:mb-7 sm:text-base">
                  আপনার প্রয়োজনীয় পণ্য সম্পর্কে বিস্তারিত জানতে আমাদের সঙ্গে কথা
                  বলুন।
                </p>

                <a
                  href="tel:+8801838041204"
                  aria-label="01838041204 নম্বরে ফোন করুন"
                  className="group inline-flex max-w-full items-center gap-3 break-all text-lg font-bold text-[#efc66f] transition-colors duration-300 hover:text-white sm:text-xl md:text-2xl"
                >
                  <Phone
                    size={22}
                    className="shrink-0 transition-transform duration-300 group-hover:rotate-12"
                    aria-hidden="true"
                  />
                  01838041204
                </a>

                <div className="mt-7 border-t border-white/20 pt-5 sm:mt-9 sm:pt-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="min-w-0 text-xs text-gray-300 sm:text-sm">
                      বিশুদ্ধতার বিশ্বস্ত ঠিকানা
                    </p>

                    <Sparkles
                      size={20}
                      className="shrink-0 text-[#efc66f]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;
