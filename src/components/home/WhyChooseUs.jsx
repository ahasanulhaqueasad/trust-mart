import { motion } from "motion/react";
import { ShieldCheck, Sparkles } from "lucide-react";

import SectionTitle from "../ui/SectionTitle";
import FeatureCard from "../ui/FeatureCard";
import features from "../../data/features";

const WhyChooseUs = () => {
  return (
    <section
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-28"
      aria-label="কেন Trust Mart বেছে নেবেন"
    >
      {/* Decorative Background */}
      <div
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d9bd78]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#1d5638]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-9 sm:mb-12 lg:mb-14">
          <SectionTitle
            subtitle="আমাদের বিশেষত্ব"
            title="কেন ট্রাস্ট মার্ট বেছে নেবেন?"
            description="গ্রাহকের সন্তুষ্টি, পণ্যের সঠিক তথ্য এবং যত্নশীল সেবাকে গুরুত্ব দিয়ে আমরা কাজ করার চেষ্টা করি।"
          />
        </div>

        {/* Trust Highlight */}
        <div className="mx-auto mb-8 flex w-full max-w-2xl min-w-0 items-center justify-center gap-3 rounded-2xl border border-[#d9bd78]/30 bg-[#f5f6ef] px-3 py-3 text-center sm:mb-10 sm:gap-4 sm:px-5 sm:py-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173f2b] text-[#efc66f] sm:h-11 sm:w-11">
            <ShieldCheck size={23} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1 text-left">
            <h3 className="text-sm font-bold text-[#173f2b] sm:text-base">
              বিশ্বাসই আমাদের অঙ্গীকার
            </h3>
            <p className="text-xs leading-5 text-gray-600 sm:text-sm">
              মানসম্মত পণ্য ও আন্তরিক সেবায় গ্রাহকের আস্থা অর্জনই আমাদের লক্ষ্য।
            </p>
          </div>

          <Sparkles
            size={20}
            className="ml-auto hidden shrink-0 text-[#c49a42] sm:block"
            aria-hidden="true"
          />
        </div>

        {/* Feature Cards */}
        {features.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.08, 0.35),
                }}
                className="min-w-0"
              >
                <FeatureCard feature={feature} />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-[#f5f6ef] px-4 py-10 text-center text-sm text-gray-600 sm:px-5 sm:py-12 sm:text-base">
            বর্তমানে কোনো বিশেষ সুবিধার তথ্য পাওয়া যায়নি।
          </p>
        )}
      </div>
    </section>
  );
};

export default WhyChooseUs;
