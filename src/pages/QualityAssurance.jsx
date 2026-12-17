import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

import SEO from "../components/common/SEO";
import SectionTitle from "../components/ui/SectionTitle";

const QualityAssurance = () => {
  const qualityPoints = [
    {
      icon: ClipboardCheck,
      title: "পণ্যের তথ্য যাচাই",
      description:
        "পণ্যের পরিচিতি ও প্রাপ্ত তথ্য যথাসম্ভব যাচাই করে গ্রাহকদের সামনে তুলে ধরার চেষ্টা করি।",
    },
    {
      icon: ShieldCheck,
      title: "সতর্কতার সঙ্গে নির্বাচন",
      description:
        "পণ্য নির্বাচনের ক্ষেত্রে প্রয়োজনীয় তথ্য ও বৈশিষ্ট্যকে গুরুত্ব দিয়ে বিবেচনা করি।",
    },
    {
      icon: CheckCircle2,
      title: "যত্নশীল উপস্থাপনা",
      description:
        "পণ্যের বিবরণ ও প্রয়োজনীয় তথ্য পরিষ্কারভাবে উপস্থাপনের চেষ্টা করি।",
    },
    {
      icon: HeartHandshake,
      title: "গ্রাহকের সন্তুষ্টি",
      description:
        "গ্রাহকের প্রশ্ন, মতামত ও অভিজ্ঞতাকে গুরুত্ব দিয়ে সেবার মান উন্নত করার চেষ্টা করি।",
    },
  ];

  return (
    <>
      <SEO
        title="গুণগত মান ও নিশ্চয়তা | Trust Mart"
        description="Trust Mart পণ্যের তথ্য যাচাই, সতর্কতার সঙ্গে পণ্য নির্বাচন এবং দায়িত্বশীল গ্রাহকসেবাকে গুরুত্ব দেয়। আমাদের গুণগত মান ও কার্যপদ্ধতি সম্পর্কে জানুন।"
        path="/quality-assurance"
      />

      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#173f2b] py-14 sm:py-20 md:py-28">
        <div
          className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#efc66f]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container relative z-10 mx-auto w-full min-w-0 px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ShieldCheck
              size={36}
              className="mx-auto mb-5 text-[#efc66f] sm:h-[42px] sm:w-[42px]"
              aria-hidden="true"
            />

            <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              গুণগত মান ও যত্ন
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-200 sm:mt-5 sm:text-base sm:leading-8">
              পণ্যের তথ্য, নির্বাচন ও গ্রাহকসেবায় আমাদের দায়িত্বশীল দৃষ্টিভঙ্গি
              সম্পর্কে জানুন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="grid min-w-0 grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="min-w-0"
            >
              <img
                src="/images/ghee.png"
                alt="ট্রাস্ট মার্টের পণ্য"
                loading="lazy"
                decoding="async"
                className="h-[280px] w-full rounded-2xl object-cover shadow-xl sm:h-[380px] sm:rounded-3xl md:h-[460px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="min-w-0"
            >
              <SectionTitle
                subtitle="গুণগত মান"
                title="মানের প্রতি আমাদের দায়িত্বশীলতা"
                description="গ্রাহকের আস্থা অর্জনের জন্য পণ্যের তথ্য, পরিচিতি ও সেবার প্রতিটি ধাপে যত্নশীল থাকার চেষ্টা করি।"
                center={false}
              />

              <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                আমরা মনে করি, ভালো কেনাকাটার অভিজ্ঞতার জন্য পণ্যের সঠিক পরিচিতি
                ও প্রয়োজনীয় তথ্য জানা অত্যন্ত গুরুত্বপূর্ণ।
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                তাই গ্রাহকের প্রশ্নের উত্তর দেওয়া, পণ্যের তথ্য পরিষ্কারভাবে তুলে
                ধরা এবং দায়িত্বশীলভাবে সেবা দেওয়াকে গুরুত্ব দিই।
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#173f2b] px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#1d5638] sm:mt-8 sm:w-auto sm:px-7 sm:text-base"
              >
                আমাদের সঙ্গে যোগাযোগ করুন
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quality Points */}
      <section className="bg-[#f5f6ef] py-14 sm:py-20 lg:py-28">
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="আমাদের কার্যপদ্ধতি"
            title="যে বিষয়গুলোকে আমরা গুরুত্ব দিই"
            description="পণ্যের মান ও গ্রাহকসেবার ক্ষেত্রে আমাদের কাজের মূল বিষয়গুলো।"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {qualityPoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -7 }}
                  className="min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:p-7"
                >
                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173f2b] sm:mb-6 sm:h-14 sm:w-14"
                    aria-hidden="true"
                  >
                    <Icon
                      size={25}
                      className="text-[#efc66f] sm:h-[27px] sm:w-[27px]"
                    />
                  </div>

                  <h3 className="mb-3 text-base font-bold text-[#173f2b] sm:text-lg">
                    {point.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {point.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl bg-[#173f2b] p-6 text-center sm:rounded-3xl sm:p-10 md:p-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              আপনার আস্থা আমাদের কাছে গুরুত্বপূর্ণ
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-200 sm:mt-5 sm:text-base sm:leading-8">
              পণ্য সম্পর্কে কোনো প্রশ্ন থাকলে নির্দ্বিধায় আমাদের সঙ্গে যোগাযোগ
              করুন।
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#efc66f] px-6 py-3.5 text-sm font-bold text-[#173f2b] transition-colors hover:bg-white sm:mt-8 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              যোগাযোগ করুন
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default QualityAssurance;
