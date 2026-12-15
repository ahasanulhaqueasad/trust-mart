import { motion } from "motion/react";
import { MessageCircle, BellRing, ArrowRight, Sparkles } from "lucide-react";

const Newsletter = () => {
  const whatsappMessage =
    "ট্রাস্ট মার্টের নতুন পণ্য ও আপডেট সম্পর্কে জানতে চাই।";

  const whatsappUrl = `https://wa.me/8801838041204?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-20">
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#efc66f]/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#1d5638]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#d9bd78]/40 bg-gradient-to-br from-[#f5f6ef] via-white to-[#f8f3e7] px-6 py-12 shadow-xl shadow-[#173f2b]/5 md:px-12 md:py-16 lg:px-16"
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

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#efc66f]/40 bg-[#173f2b] shadow-xl shadow-[#173f2b]/15"
              aria-hidden="true"
            >
              <BellRing size={34} className="text-[#efc66f]" />
            </motion.div>

            {/* Label */}
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d9bd78]/40 bg-white px-4 py-2 text-sm font-semibold text-[#1d5638] shadow-sm">
              <Sparkles
                size={15}
                className="text-[#b58a35]"
                aria-hidden="true"
              />
              নতুন আপডেট
            </span>

            {/* Heading */}
            <h2 className="text-3xl font-bold leading-tight text-[#173f2b] md:text-4xl lg:text-5xl">
              নতুন পণ্যের খবর
              <span className="mt-2 block text-[#b58a35]">
                সবার আগে জানতে চান?
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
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
              className="group mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#173f2b] px-7 py-4 font-semibold text-white shadow-lg shadow-[#173f2b]/20 transition-colors duration-300 hover:bg-[#1d5638] sm:px-9"
            >
              <MessageCircle size={20} aria-hidden="true" />
              WhatsApp-এ যোগাযোগ করুন
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.a>

            {/* Bottom Note */}
            <p className="mt-6 text-sm font-medium text-gray-500">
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
