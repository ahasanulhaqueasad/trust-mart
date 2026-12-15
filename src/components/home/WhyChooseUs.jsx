import { motion } from "motion/react";
import { ShieldCheck, Sparkles } from "lucide-react";

import SectionTitle from "../ui/SectionTitle";
import FeatureCard from "../ui/FeatureCard";
import features from "../../data/features";

const WhyChooseUs = () => {
  return (
    <section
      className="relative overflow-hidden bg-white py-20 lg:py-28"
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

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        {/* Section Heading */}
        <div className="mb-14">
          <SectionTitle
            subtitle="আমাদের বিশেষত্ব"
            title="কেন ট্রাস্ট মার্ট বেছে নেবেন?"
            description="গ্রাহকের সন্তুষ্টি, পণ্যের সঠিক তথ্য এবং যত্নশীল সেবাকে গুরুত্ব দিয়ে আমরা কাজ করার চেষ্টা করি।"
          />
        </div>

        {/* Trust Highlight */}
        <div className="mx-auto mb-10 flex max-w-2xl items-center justify-center gap-3 rounded-2xl border border-[#d9bd78]/30 bg-[#f5f6ef] px-5 py-4 text-center">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f2b] text-[#efc66f]">
            <ShieldCheck size={23} aria-hidden="true" />
          </div>

          <div className="text-left">
            <h3 className="font-bold text-[#173f2b]">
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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
              >
                <FeatureCard feature={feature} />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-[#f5f6ef] px-5 py-12 text-center text-gray-600">
            বর্তমানে কোনো বিশেষ সুবিধার তথ্য পাওয়া যায়নি।
          </p>
        )}
      </div>
    </section>
  );
};

export default WhyChooseUs;
