import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { PackageCheck, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

const CarefulPackaging = () => {
  const packagingFeatures = [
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
        "পরিবহন ও হস্তান্তরের সময় পণ্যের সুরক্ষার বিষয়টি গুরুত্ব দিয়ে বিবেচনা করি।",
    },
    {
      icon: Sparkles,
      title: "পরিচ্ছন্নতা বজায় রাখা",
      description:
        "প্যাকেজিংয়ের ক্ষেত্রে পরিচ্ছন্ন ও পরিপাটি উপস্থাপনার প্রতি গুরুত্ব দিই।",
    },
  ];

  return (
    <section
      className="bg-[#f5f6ef] py-14 sm:py-20 lg:py-28"
      aria-labelledby="packaging-section-title"
    >
      <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >
            <SectionTitle
              subtitle="যত্নশীল প্যাকেজিং"
              title="প্যাকেজিংয়েও যত্নের ছোঁয়া"
              description="পণ্য গ্রাহকের কাছে পৌঁছে দেওয়ার ক্ষেত্রে প্যাকেজিং একটি গুরুত্বপূর্ণ বিষয়। তাই পণ্য গুছিয়ে ও যত্নসহকারে প্যাকেজিং করার চেষ্টা করি।"
              center={false}
            />

            <ul className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
              {packagingFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <li
                    key={feature.title}
                    className="flex min-w-0 items-start gap-3 sm:gap-4"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f2b] sm:h-12 sm:w-12"
                      aria-hidden="true"
                    >
                      <Icon size={23} className="text-[#efc66f]" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="mb-2 text-base font-bold text-[#173f2b] sm:text-lg">
                        {feature.title}
                      </h3>

                      <p className="text-sm leading-7 text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              to="/careful-packaging"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#173f2b] px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-[#1d5638] sm:mt-9 sm:w-auto"
            >
              বিস্তারিত জানুন
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative min-w-0"
          >
            <div
              className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#efc66f]/30 blur-2xl"
              aria-hidden="true"
            />

            <img
              src="/images/packaging.png"
              alt="Trust Mart-এর পণ্য যত্নসহকারে প্যাকেজিং করার দৃশ্য"
              title="Trust Mart-এর যত্নশীল প্যাকেজিং"
              width="600"
              height="480"
              loading="lazy"
              decoding="async"
              className="relative h-[280px] w-full rounded-3xl object-cover shadow-xl sm:h-[380px] md:h-[480px]"
            />

            <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
              <h3 className="text-base font-bold text-[#173f2b] sm:text-lg">
                যত্নশীল প্যাকেজিং
              </h3>

              <p className="mt-1 text-sm text-gray-600">
                পণ্যের উপস্থাপনায় পরিচ্ছন্নতা ও যত্ন।
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CarefulPackaging;
