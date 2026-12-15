import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Leaf, MapPin, SearchCheck, ArrowRight, Sparkles } from "lucide-react";

import SectionTitle from "../ui/SectionTitle";

const ProductSource = () => {
  const sourceFeatures = [
    {
      icon: MapPin,
      title: "উৎস সম্পর্কে তথ্য",
      description:
        "পণ্য কোথা থেকে সংগ্রহ করা হয়েছে, সে সম্পর্কে প্রাসঙ্গিক তথ্য জানার সুযোগ।",
    },
    {
      icon: SearchCheck,
      title: "তথ্যের স্বচ্ছতা",
      description:
        "পণ্যের পরিচিতি ও প্রাপ্ত তথ্য গ্রাহকদের কাছে পরিষ্কারভাবে তুলে ধরার চেষ্টা।",
    },
    {
      icon: Leaf,
      title: "সচেতন নির্বাচন",
      description:
        "পণ্য কেনার আগে তার উৎস ও বৈশিষ্ট্য সম্পর্কে জেনে সিদ্ধান্ত নেওয়ার সুযোগ।",
    },
  ];

  return (
    <section
      className="relative overflow-hidden bg-[#f5f6ef] py-20 lg:py-28"
      aria-label="পণ্যের উৎস ও পরিচিতি"
    >
      {/* Decorative Background */}
      <div
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#d9bd78]/15 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#1d5638]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <SectionTitle
              subtitle="পণ্যের উৎস"
              title="পণ্যের উৎস সম্পর্কে জানুন"
              description="কেনাকাটার ক্ষেত্রে পণ্যের উৎস ও পরিচিতি সম্পর্কে জানা গুরুত্বপূর্ণ। তাই আমরা প্রাসঙ্গিক তথ্য গ্রাহকদের সামনে তুলে ধরতে গুরুত্ব দিই।"
              center={false}
            />

            {/* Source Features */}
            <div className="mt-9 space-y-4">
              {sourceFeatures.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                    }}
                    className="group flex gap-4 rounded-2xl border border-[#e8e6d9] bg-white/80 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#d9bd78] hover:shadow-lg"
                  >
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#173f2b] transition-colors duration-300 group-hover:bg-[#c49a42]"
                      aria-hidden="true"
                    >
                      <Icon
                        size={23}
                        className="text-[#efc66f] transition-colors duration-300 group-hover:text-white"
                      />
                    </div>

                    <div>
                      <h3 className="mb-2 text-lg font-bold text-[#173f2b]">
                        {item.title}
                      </h3>

                      <p className="text-sm leading-7 text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              to="/source-information"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#173f2b] px-7 py-4 font-semibold text-white shadow-lg shadow-[#173f2b]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1d5638] hover:shadow-xl"
            >
              বিস্তারিত জানুন
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto w-full max-w-xl"
          >
            {/* Decorative Shapes */}
            <div
              className="absolute -right-5 -top-5 h-36 w-36 rounded-full bg-[#efc66f]/30 blur-2xl"
              aria-hidden="true"
            />

            <div
              className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-[#1d5638]/10 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative rounded-[2rem] border border-[#d9bd78]/40 bg-white p-2.5 shadow-2xl shadow-[#173f2b]/10">
              <img
                src="/images/honey.png"
                alt="Trust Mart-এর মধু পণ্য"
                title="Trust Mart-এর পণ্যের উৎস ও পরিচিতি"
                loading="lazy"
                decoding="async"
                className="h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[430px] lg:h-[480px]"
              />

              {/* Image Information Card */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                <div className="mb-2 flex items-center gap-2">
                  <Sparkles
                    size={17}
                    className="text-[#c49a42]"
                    aria-hidden="true"
                  />

                  <span className="text-xs font-semibold uppercase tracking-wider text-[#a17b32]">
                    Trust Mart Promise
                  </span>
                </div>

                <p className="text-lg font-bold text-[#173f2b]">
                  সঠিক তথ্য, সচেতন কেনাকাটা
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-600">
                  পণ্য সম্পর্কে জেনে বুঝে কেনাকাটা করুন।
                </p>
              </div>
            </div>

            {/* Image Corner Decoration */}
            <div
              className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-3xl border-2 border-[#d9bd78]/50"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductSource;
