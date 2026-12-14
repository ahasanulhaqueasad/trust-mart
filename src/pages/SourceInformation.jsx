import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Leaf,
  MapPin,
  SearchCheck,
  Info,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import SEO from "../components/common/SEO";
import SectionTitle from "../components/ui/SectionTitle";

const SourceInformation = () => {
  const sourcePoints = [
    {
      icon: MapPin,
      title: "পণ্যের উৎস",
      description:
        "পণ্য কোথা থেকে সংগ্রহ করা হয়েছে, সে সম্পর্কে প্রাসঙ্গিক তথ্য জানার সুযোগ।",
    },
    {
      icon: SearchCheck,
      title: "পণ্যের পরিচিতি",
      description:
        "পণ্যের বৈশিষ্ট্য, ব্যবহার ও অন্যান্য প্রয়োজনীয় তথ্য তুলে ধরার চেষ্টা।",
    },
    {
      icon: Info,
      title: "তথ্যের স্বচ্ছতা",
      description:
        "পণ্য সম্পর্কে প্রাপ্ত তথ্য গ্রাহকদের কাছে পরিষ্কারভাবে উপস্থাপন করা।",
    },
    {
      icon: ShieldCheck,
      title: "সচেতন কেনাকাটা",
      description:
        "পণ্য সম্পর্কে জেনে ও বুঝে কেনাকাটার সিদ্ধান্ত নেওয়ার সুযোগ তৈরি করা।",
    },
  ];

  return (
    <>
      <SEO
        title="পণ্যের উৎস ও পরিচিতি | Trust Mart"
        description="Trust Mart-এর পণ্যের উৎস, পরিচিতি ও বৈশিষ্ট্য সম্পর্কে জানুন। পণ্য সম্পর্কে সঠিক তথ্য জেনে সচেতনভাবে কেনাকাটার সিদ্ধান্ত নিন।"
        path="/source-information"
      />

      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#173f2b] py-20 md:py-28">
        <div
          className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#efc66f]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container relative z-10 mx-auto px-4 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Leaf
              size={42}
              className="mx-auto mb-5 text-[#efc66f]"
              aria-hidden="true"
            />

            <h1 className="text-4xl font-bold text-white md:text-5xl">
              পণ্যের উৎস ও পরিচিতি
            </h1>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-200">
              পণ্যের উৎস ও প্রয়োজনীয় তথ্য সম্পর্কে জানুন। সচেতনভাবে কেনাকাটার
              সিদ্ধান্ত নিন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src="/images/honey.png"
                alt="ট্রাস্ট মার্টের পণ্য"
                loading="lazy"
                decoding="async"
                className="h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[460px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionTitle
                subtitle="পণ্যের তথ্য"
                title="কেন পণ্যের উৎস জানা গুরুত্বপূর্ণ?"
                description="পণ্য কেনার আগে তার উৎস, পরিচিতি ও বৈশিষ্ট্য সম্পর্কে জানা একটি সচেতন সিদ্ধান্ত গ্রহণে সহায়তা করে।"
                center={false}
              />

              <p className="leading-8 text-gray-600">
                আমরা মনে করি, গ্রাহকের কাছে পণ্যের সঠিক ও প্রাসঙ্গিক তথ্য তুলে
                ধরা গুরুত্বপূর্ণ। তাই পণ্য সম্পর্কে যে তথ্য পাওয়া যায়, তা
                পরিষ্কারভাবে জানাতে আমরা গুরুত্ব দিই।
              </p>

              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#173f2b] px-7 py-3.5 font-semibold text-white transition-colors hover:bg-[#1d5638]"
              >
                পণ্য দেখুন
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Source Information Features */}
      <section className="bg-[#f5f6ef] py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionTitle
            subtitle="আমাদের দৃষ্টিভঙ্গি"
            title="পণ্যের তথ্য উপস্থাপনায় আমাদের গুরুত্ব"
            description="পণ্যের উৎস ও পরিচিতি সম্পর্কে গ্রাহকদের প্রয়োজনীয় তথ্য জানাতে আমরা যেসব বিষয়কে গুরুত্ব দিই।"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sourcePoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -7 }}
                  className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm"
                >
                  <div
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#173f2b]"
                    aria-hidden="true"
                  >
                    <Icon size={27} className="text-[#efc66f]" />
                  </div>

                  <h3 className="mb-3 text-lg font-bold text-[#173f2b]">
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
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-3xl bg-[#173f2b] p-8 text-center md:p-12">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              পণ্যের উৎস সম্পর্কে জানতে চান?
            </h2>

            <p className="mt-5 leading-8 text-gray-200">
              নির্দিষ্ট কোনো পণ্যের উৎস বা পরিচিতি সম্পর্কে জানতে আমাদের সঙ্গে
              যোগাযোগ করুন।
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#efc66f] px-8 py-4 font-bold text-[#173f2b] transition-colors hover:bg-white"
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

export default SourceInformation;
