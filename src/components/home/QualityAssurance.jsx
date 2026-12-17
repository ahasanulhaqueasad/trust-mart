import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  CheckCircle2,
  ClipboardCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import SectionTitle from "../ui/SectionTitle";

const QualityAssurance = () => {
  const qualityPoints = [
    {
      icon: CheckCircle2,
      title: "পণ্যের তথ্য যাচাই",
      description:
        "পণ্যের পরিচিতি ও প্রাপ্ত তথ্য যথাসম্ভব যাচাই করে উপস্থাপনের চেষ্টা করি।",
    },
    {
      icon: ClipboardCheck,
      title: "সতর্কতার সঙ্গে নির্বাচন",
      description:
        "পণ্য নির্বাচনের ক্ষেত্রে প্রয়োজনীয় তথ্য ও বৈশিষ্ট্যকে গুরুত্ব দিই।",
    },
    {
      icon: ShieldCheck,
      title: "গ্রাহকের সন্তুষ্টি",
      description:
        "গ্রাহকের প্রশ্ন ও মতামতকে গুরুত্ব দিয়ে সেবার মান উন্নত করার চেষ্টা করি।",
    },
  ];

  return (
    <section
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-28"
      aria-label="Trust Mart-এর গুণগত মান ও নিশ্চয়তা"
    >
      {/* Decorative Background */}
      <div
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#d9bd78]/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#1d5638]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto w-full min-w-0 max-w-xl"
          >
            {/* Decorative Shapes */}
            <div
              className="absolute -left-3 -top-3 h-28 w-28 rounded-full bg-[#efc66f]/30 blur-2xl sm:-left-5 sm:-top-5 sm:h-36 sm:w-36"
              aria-hidden="true"
            />

            <div
              className="absolute -bottom-3 -right-3 h-28 w-28 rounded-full bg-[#1d5638]/10 blur-2xl sm:-bottom-5 sm:-right-5 sm:h-32 sm:w-32"
              aria-hidden="true"
            />

            <div className="relative rounded-[1.5rem] border border-[#d9bd78]/40 bg-white p-2 shadow-2xl shadow-[#173f2b]/10 sm:rounded-[2rem] sm:p-2.5">
              <img
                src="/images/ghee.png"
                alt="Trust Mart-এর দেশি ঘি"
                title="Trust Mart-এর পণ্যের গুণগত মান"
                loading="lazy"
                decoding="async"
                className="h-[280px] w-full rounded-[1.1rem] object-cover sm:h-[380px] sm:rounded-[1.5rem] md:h-[430px] lg:h-[480px]"
              />

              {/* Quality Information Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#173f2b]/95 p-3 text-white shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8 sm:rounded-2xl sm:p-5">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#efc66f]/30 bg-white/10 sm:h-14 sm:w-14">
                    <ShieldCheck
                      size={26}
                      className="text-[#efc66f] sm:hidden"
                      aria-hidden="true"
                    />
                    <ShieldCheck
                      size={30}
                      className="hidden text-[#efc66f] sm:block"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold sm:text-lg">
                      মানের প্রতি যত্ন
                    </h3>

                    <p className="mt-1 text-xs text-gray-200 sm:text-sm">
                      দায়িত্বশীল সেবার প্রতিশ্রুতি
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="min-w-0"
          >
            <SectionTitle
              subtitle="গুণগত মান"
              title="মানের প্রতি আমাদের যত্ন"
              description="গ্রাহকের আস্থা অর্জনের জন্য পণ্যের পরিচিতি, প্রাপ্ত তথ্য এবং সেবার প্রতিটি ধাপে যত্নশীল থাকার চেষ্টা করি।"
              center={false}
            />

            {/* Quality Points */}
            <div className="mt-7 space-y-3 sm:mt-9 sm:space-y-4">
              {qualityPoints.map((point, index) => {
                const Icon = point.icon;

                return (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                    }}
                    className="group flex min-w-0 items-start gap-3 rounded-2xl border border-[#e8e6d9] bg-[#f5f6ef]/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#d9bd78] hover:bg-white hover:shadow-lg sm:gap-4 sm:p-5"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f2b]/10 transition-colors duration-300 group-hover:bg-[#173f2b] sm:h-12 sm:w-12"
                      aria-hidden="true"
                    >
                      <Icon
                        size={23}
                        className="text-[#173f2b] transition-colors duration-300 group-hover:text-[#efc66f]"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="mb-2 text-base font-bold text-[#173f2b] sm:text-lg">
                        {point.title}
                      </h3>

                      <p className="text-sm leading-6 text-gray-600 sm:leading-7">
                        {point.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Trust Note */}
            <div className="mt-5 flex min-w-0 items-start gap-3 rounded-xl border border-[#d9bd78]/30 bg-[#f5f6ef] px-3 py-3 sm:mt-7 sm:items-center sm:px-4">
              <Sparkles
                size={19}
                className="mt-0.5 shrink-0 text-[#c49a42] sm:mt-0"
                aria-hidden="true"
              />

              <p className="min-w-0 text-sm font-medium leading-6 text-[#173f2b]">
                প্রতিটি ধাপে গ্রাহকের আস্থা ও সন্তুষ্টিকে গুরুত্ব দিই।
              </p>
            </div>

            {/* CTA */}
            <Link
              to="/quality-assurance"
              className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#173f2b] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#173f2b]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1d5638] hover:shadow-xl sm:mt-9 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              আরও জানুন
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QualityAssurance;
