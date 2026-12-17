import { motion } from "motion/react";
import { MessageCircle, HeartHandshake, Star, Sparkles } from "lucide-react";

const Testimonials = () => {
  const feedbackMessage = "ট্রাস্ট মার্ট সম্পর্কে আমার মতামত জানাতে চাই।";

  const feedbackUrl = `https://wa.me/8801838041204?text=${encodeURIComponent(
    feedbackMessage,
  )}`;

  return (
    <section
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-28"
      aria-label="গ্রাহকের মতামত"
    >
      <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-2xl border border-[#d9bd78]/30 bg-gradient-to-br from-[#173f2b] via-[#1d5638] to-[#102e20] px-4 py-12 text-center shadow-2xl shadow-[#173f2b]/15 sm:rounded-[2rem] sm:px-8 sm:py-16 md:px-12 md:py-20"
        >
          {/* Decorative Background */}
          <div
            className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#efc66f]/15 blur-3xl"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute right-10 top-10 hidden text-[#efc66f]/20 md:block"
            aria-hidden="true"
          >
            <Sparkles size={75} />
          </div>

          <div
            className="pointer-events-none absolute bottom-10 left-10 hidden text-[#efc66f]/15 md:block"
            aria-hidden="true"
          >
            <Star size={65} />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-3xl">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mb-6 flex justify-center sm:mb-7"
            >
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#efc66f]/50 bg-[#efc66f] shadow-xl shadow-black/10 sm:h-20 sm:w-20 sm:rounded-3xl"
                aria-hidden="true"
              >
                <HeartHandshake
                  size={32}
                  className="text-[#173f2b] sm:hidden"
                />
                <HeartHandshake
                  size={39}
                  className="hidden text-[#173f2b] sm:block"
                />
              </div>
            </motion.div>

            {/* Label */}
            <span className="mx-auto mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#efc66f]/30 bg-white/10 px-3 py-2 text-xs font-semibold text-[#efc66f] backdrop-blur-sm sm:px-5 sm:text-sm">
              <Sparkles size={15} aria-hidden="true" />
              আপনার মতামত আমাদের কাছে গুরুত্বপূর্ণ
            </span>

            {/* Heading */}
            <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
              আপনার অভিজ্ঞতা
              <span className="mt-2 block text-[#efc66f]">
                আমাদের অনুপ্রেরণা
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-200 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
              ট্রাস্ট মার্ট থেকে কেনাকাটার পর আপনার অভিজ্ঞতা ও মতামত আমাদের
              সঙ্গে শেয়ার করুন। আপনার পরামর্শ আমাদের সেবার মান উন্নত করতে
              সাহায্য করবে।
            </p>

            {/* Decorative Stars */}
            <div
              className="mb-7 mt-7 flex justify-center gap-1.5 sm:mb-9 sm:mt-8 sm:gap-2"
              aria-hidden="true"
            >
              {[1, 2, 3, 4, 5].map((item) => (
                <Star
                  key={item}
                  size={21}
                  className="text-[#efc66f] sm:h-[23px] sm:w-[23px]"
                  fill="#efc66f"
                />
              ))}
            </div>

            {/* WhatsApp Feedback */}
            <motion.a
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              href={feedbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp-এ Trust Mart-কে আপনার মতামত জানান (নতুন ট্যাবে খুলবে)"
              className="group inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[#efc66f] px-5 py-3.5 text-sm font-bold text-[#173f2b] shadow-xl shadow-black/10 transition-colors duration-300 hover:bg-white sm:w-auto sm:gap-3 sm:px-8 sm:py-4 sm:text-base"
            >
              <MessageCircle
                size={21}
                className="shrink-0 transition-transform duration-300 group-hover:rotate-12"
                aria-hidden="true"
              />
              আপনার মতামত জানান
            </motion.a>

            {/* Bottom Note */}
            <p className="mt-5 text-xs font-medium leading-5 tracking-wide text-white/60 sm:mt-6">
              আপনার প্রতিটি পরামর্শ আমাদের কাছে মূল্যবান
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
