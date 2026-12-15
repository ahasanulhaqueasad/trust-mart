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
      className="relative overflow-hidden bg-white py-20 lg:py-28"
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

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto w-full max-w-xl"
          >
            {/* Decorative Shapes */}
            <div
              className="absolute -left-5 -top-5 h-36 w-36 rounded-full bg-[#efc66f]/30 blur-2xl"
              aria-hidden="true"
            />

            <div
              className="absolute -bottom-5 -right-5 h-32 w-32 rounded-full bg-[#1d5638]/10 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative rounded-[2rem] border border-[#d9bd78]/40 bg-white p-2.5 shadow-2xl shadow-[#173f2b]/10">
              <img
                src="/images/ghee.png"
                alt="Trust Mart-এর দেশি ঘি"
                title="Trust Mart-এর পণ্যের গুণগত মান"
                loading="lazy"
                decoding="async"
                className="h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[430px] lg:h-[480px]"
              />

              {/* Quality Information Card */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-[#173f2b]/95 p-5 text-white shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#efc66f]/30 bg-white/10">
                    <ShieldCheck
                      size={30}
                      className="text-[#efc66f]"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold">মানের প্রতি যত্ন</h3>

                    <p className="mt-1 text-sm text-gray-200">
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
          >
            <SectionTitle
              subtitle="গুণগত মান"
              title="মানের প্রতি আমাদের যত্ন"
              description="গ্রাহকের আস্থা অর্জনের জন্য পণ্যের পরিচিতি, প্রাপ্ত তথ্য এবং সেবার প্রতিটি ধাপে যত্নশীল থাকার চেষ্টা করি।"
              center={false}
            />

            {/* Quality Points */}
            <div className="mt-9 space-y-4">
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
                    className="group flex items-start gap-4 rounded-2xl border border-[#e8e6d9] bg-[#f5f6ef]/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d9bd78] hover:bg-white hover:shadow-lg"
                  >
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#173f2b]/10 transition-colors duration-300 group-hover:bg-[#173f2b]"
                      aria-hidden="true"
                    >
                      <Icon
                        size={23}
                        className="text-[#173f2b] transition-colors duration-300 group-hover:text-[#efc66f]"
                      />
                    </div>

                    <div>
                      <h3 className="mb-2 text-lg font-bold text-[#173f2b]">
                        {point.title}
                      </h3>

                      <p className="text-sm leading-7 text-gray-600">
                        {point.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Trust Note */}
            <div className="mt-7 flex items-center gap-3 rounded-xl border border-[#d9bd78]/30 bg-[#f5f6ef] px-4 py-3">
              <Sparkles
                size={19}
                className="shrink-0 text-[#c49a42]"
                aria-hidden="true"
              />

              <p className="text-sm font-medium leading-6 text-[#173f2b]">
                প্রতিটি ধাপে গ্রাহকের আস্থা ও সন্তুষ্টিকে গুরুত্ব দিই।
              </p>
            </div>

            {/* CTA */}
            <Link
              to="/quality-assurance"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#173f2b] px-7 py-4 font-semibold text-white shadow-lg shadow-[#173f2b]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1d5638] hover:shadow-xl"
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
