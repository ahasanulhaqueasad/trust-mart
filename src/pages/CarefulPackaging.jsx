import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Box,
  ArrowRight,
} from "lucide-react";

import SEO from "../components/common/SEO";
import SectionTitle from "../components/ui/SectionTitle";

const CarefulPackaging = () => {
  const packagingPoints = [
    {
      icon: PackageCheck,
      title: "যত্নসহকারে প্যাকেজিং",
      description:
        "পণ্য প্যাকেজিংয়ের সময় যথাসম্ভব যত্ন ও সতর্কতা বজায় রাখার চেষ্টা করি।",
    },
    {
      icon: ShieldCheck,
      title: "পণ্যের সুরক্ষা",
      description:
        "পণ্য পরিবহন ও হস্তান্তরের সময় সুরক্ষার বিষয়টি গুরুত্ব দিয়ে বিবেচনা করি।",
    },
    {
      icon: Sparkles,
      title: "পরিচ্ছন্নতা",
      description:
        "প্যাকেজিংয়ের ক্ষেত্রে পরিচ্ছন্ন ও পরিপাটি উপস্থাপনার প্রতি গুরুত্ব দিই।",
    },
    {
      icon: Box,
      title: "পরিপাটি উপস্থাপনা",
      description:
        "পণ্য গুছিয়ে প্যাকেজিং করে গ্রাহকের কাছে সুন্দরভাবে উপস্থাপনের চেষ্টা করি।",
    },
  ];

  return (
    <>
      <SEO
        title="যত্নশীল প্যাকেজিং | Trust Mart"
        description="Trust Mart-এ পণ্য প্যাকেজিংয়ের ক্ষেত্রে পরিচ্ছন্নতা, সতর্কতা, পণ্যের সুরক্ষা ও পরিপাটি উপস্থাপনাকে গুরুত্ব দেওয়া হয়। আমাদের প্যাকেজিং পদ্ধতি সম্পর্কে জানুন।"
        path="/careful-packaging"
      />

      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#173f2b] py-14 sm:py-20 md:py-28">
        <div
          className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#efc66f]/10 blur-3xl sm:h-72 sm:w-72"
          aria-hidden="true"
        />

        <div className="container relative z-10 mx-auto w-full min-w-0 px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <PackageCheck
              size={36}
              className="mx-auto mb-4 text-[#efc66f] sm:mb-5 sm:h-[42px] sm:w-[42px]"
              aria-hidden="true"
            />

            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              যত্নশীল প্যাকেজিং
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-200 sm:mt-5 sm:text-base sm:leading-8">
              পণ্য প্যাকেজিংয়ের ক্ষেত্রে পরিচ্ছন্নতা, সতর্কতা ও যত্নশীলতার
              গুরুত্ব সম্পর্কে জানুন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section
        className="bg-white py-14 sm:py-16 lg:py-28"
        aria-label="প্যাকেজিং সম্পর্কে বিস্তারিত"
      >
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="grid min-w-0 grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full min-w-0"
            >
              <img
                src="/images/packaging.png"
                alt="Trust Mart-এর পণ্য প্যাকেজিং"
                title="Trust Mart - যত্নশীল প্যাকেজিং"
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
              className="w-full min-w-0"
            >
              <SectionTitle
                subtitle="প্যাকেজিংয়ের যত্ন"
                title="পণ্য প্যাকেজিংয়েও আমাদের গুরুত্ব"
                description="পণ্য গ্রাহকের কাছে পৌঁছে দেওয়ার ক্ষেত্রে প্যাকেজিং একটি গুরুত্বপূর্ণ বিষয়। তাই পণ্য গুছিয়ে ও যত্নসহকারে প্যাকেজিং করার চেষ্টা করি।"
                center={false}
              />

              <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                একটি সুন্দর কেনাকাটার অভিজ্ঞতার অংশ হলো পণ্যের পরিপাটি
                উপস্থাপনা। আমরা প্যাকেজিংয়ের ক্ষেত্রে পরিচ্ছন্নতা ও সতর্কতা বজায়
                রাখার চেষ্টা করি।
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#173f2b] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d5638] sm:mt-8 sm:w-auto sm:px-7 sm:text-base"
              >
                যোগাযোগ করুন
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Packaging Features */}
      <section className="bg-[#f5f6ef] py-14 sm:py-16 lg:py-28">
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="আমাদের পদ্ধতি"
            title="প্যাকেজিংয়ের ক্ষেত্রে চারটি গুরুত্বপূর্ণ বিষয়"
            description="পণ্য প্যাকেজিংয়ের সময় যেসব বিষয়কে আমরা গুরুত্ব দেওয়ার চেষ্টা করি।"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {packagingPoints.map((point, index) => {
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
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173f2b] sm:mb-6 sm:h-14 sm:w-14"
                    aria-hidden="true"
                  >
                    <Icon size={27} className="text-[#efc66f]" />
                  </div>

                  <h3 className="mb-2 text-base font-bold text-[#173f2b] sm:mb-3 sm:text-lg">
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

      {/* Contact CTA */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl bg-[#173f2b] p-5 text-center sm:rounded-3xl sm:p-8 md:p-12">
            <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
              প্যাকেজিং সম্পর্কে জানতে চান?
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-200 sm:mt-5 sm:text-base sm:leading-8">
              আমাদের পণ্য প্যাকেজিং ও অর্ডার সম্পর্কে বিস্তারিত জানতে সরাসরি
              যোগাযোগ করুন।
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

export default CarefulPackaging;
