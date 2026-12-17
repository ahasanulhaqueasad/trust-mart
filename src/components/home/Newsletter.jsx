import { motion } from "motion/react";
import { MessageCircle, BellRing, ArrowRight, Sparkles } from "lucide-react";

const Newsletter = () => {
  const whatsappMessage =
    "ট্রাস্ট মার্টের নতুন পণ্য ও আপডেট সম্পর্কে জানতে চাই।";

  const whatsappUrl = `https://wa.me/8801838041204?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-20">
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#efc66f]/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#1d5638]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-2xl border border-[#d9bd78]/40 bg-gradient-to-br from-[#f5f6ef] via-white to-[#f8f3e7] px-4 py-9 shadow-xl shadow-[#173f2b]/5 sm:rounded-[2rem] sm:px-8 sm:py-12 md:px-12 md:py-16 lg:px-16"
        >
          {/* Decorative Circles */}
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[35px] border-[#efc66f]/10"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[35px] border-[#1d5638]/5"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-3xl min-w-0 text-center">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#efc66f]/40 bg-[#173f2b] shadow-xl shadow-[#173f2b]/15 sm:mb-7 sm:h-20 sm:w-20 sm:rounded-3xl"
              aria-hidden="true"
            >
              <BellRing size={34} className="text-[#efc66f]" />
            </motion.div>

            {/* Label */}
            <span className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#d9bd78]/40 bg-white px-3 py-2 text-xs font-semibold text-[#1d5638] shadow-sm sm:mb-5 sm:px-4 sm:text-sm">
              <Sparkles
                size={15}
                className="shrink-0 text-[#b58a35]"
                aria-hidden="true"
              />
              নতুন আপডেট
            </span>

            {/* Heading */}
            <h2 className="text-2xl font-bold leading-tight text-[#173f2b] sm:text-3xl md:text-4xl lg:text-5xl">
              নতুন পণ্যের খবর
              <span className="mt-2 block text-[#b58a35]">
                সবার আগে জানতে চান?
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
              Trust Mart-এর নতুন পণ্য, পণ্যের তথ্য এবং অন্যান্য আপডেট জানতে
              আমাদের সঙ্গে যোগাযোগ রাখুন। আপনার পছন্দের পণ্যের খবর পৌঁছে যাবে
              সরাসরি আপনার WhatsApp-এ।
            </p>

            {/* WhatsApp Button */}
            <motion.a
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="নতুন পণ্য ও আপডেট সম্পর্কে জানতে Trust Mart-কে WhatsApp বার্তা পাঠান (নতুন ট্যাবে খুলবে)"
              className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#173f2b] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#173f2b]/20 transition-colors duration-300 hover:bg-[#1d5638] sm:mt-9 sm:w-auto sm:gap-3 sm:px-9 sm:py-4 sm:text-base"
            >
              <MessageCircle
                size={20}
                className="shrink-0"
                aria-hidden="true"
              />
              WhatsApp-এ যোগাযোগ করুন
              <ArrowRight
                size={19}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.a>

            {/* Bottom Note */}
            <p className="mt-5 text-xs font-medium leading-6 text-gray-500 sm:mt-6 sm:text-sm">
              <span className="text-[#b58a35]">✦</span> বিশ্বস্ত পণ্য, মানসম্মত
              সেবা এবং আন্তরিক যোগাযোগ।
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
