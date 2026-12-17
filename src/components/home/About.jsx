import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

const About = () => {
  const commitments = [
    "গ্রাহকের প্রয়োজনকে গুরুত্ব দেওয়া",
    "পণ্যের সঠিক তথ্য তুলে ধরা",
    "প্যাকেজিংয়ে যত্নশীল থাকা",
    "গ্রাহকের সঙ্গে সরাসরি যোগাযোগ",
  ];

  return (
    <section
      className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-28"
      aria-labelledby="about-section-title"
    >
      {/* Decorative Background */}
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#d6ad55]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative min-w-0"
          >
            <div
              className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#efc66f]/25 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative rounded-[2rem] border border-[#d6ad55]/30 bg-[#f5f6ef] p-2.5 sm:p-3">
              <img
                src="/images/packaging.png"
                alt="Trust Mart-এর পণ্য যত্নসহকারে প্যাকেজিং করার দৃশ্য"
                title="Trust Mart-এর যত্নশীল প্যাকেজিং"
                width="600"
                height="470"
                className="relative h-[280px] w-full rounded-[1.5rem] object-cover shadow-lg sm:h-[380px] md:h-[470px]"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute right-5 top-5 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2.5 shadow-lg backdrop-blur-sm sm:right-7 sm:top-7 sm:px-4 sm:py-3">
                <ShieldCheck size={22} className="shrink-0 text-[#1d5638]" />
                <span className="text-xs font-bold text-[#173f2b] sm:text-sm">
                  যত্নশীল সেবা
                </span>
              </div>
            </div>

            {/* Brand Card */}
            <div className="absolute -bottom-5 right-0 max-w-[85%] rounded-2xl border border-[#efc66f]/30 bg-gradient-to-br from-[#173f2b] to-[#102e20] p-4 text-white shadow-xl sm:-bottom-6 sm:-right-3 sm:p-5 md:-right-6 md:p-7">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles size={17} className="shrink-0 text-[#efc66f]" />
                <span className="text-xs font-semibold text-[#efc66f]">
                  OUR PROMISE
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                Trust Mart
              </h3>

              <p className="mt-1 text-xs text-gray-200 sm:text-sm">
                বিশুদ্ধতার বিশ্বস্ত ঠিকানা
              </p>

              <div className="mt-4 h-1 w-10 rounded-full bg-[#c99b3b]" />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="min-w-0 pt-6 sm:pt-8 lg:pt-0"
          >
            <SectionTitle
              subtitle="আমাদের সম্পর্কে"
              title="কেন Trust Mart?"
              description="Trust Mart একটি গ্রাহককেন্দ্রিক অনলাইন কেনাকাটার উদ্যোগ। আমাদের লক্ষ্য হলো প্রয়োজনীয় পণ্য কেনাকাটাকে সহজ, স্বাচ্ছন্দ্যময় ও তথ্যনির্ভর করে তোলা।"
              center={false}
            />

            <p className="mb-8 text-sm leading-8 text-gray-600 sm:text-base">
              আমরা মনে করি, কেনাকাটার ক্ষেত্রে পণ্যের তথ্য, গ্রাহকের সঙ্গে
              যোগাযোগ এবং প্যাকেজিংয়ের যত্ন অত্যন্ত গুরুত্বপূর্ণ। তাই প্রতিটি
              ক্ষেত্রে দায়িত্বশীলভাবে কাজ করার চেষ্টা করি।
            </p>

            {/* Commitments */}
            <div className="mb-8 rounded-2xl border border-[#d6ad55]/20 bg-[#f8f9f4] p-4 sm:mb-9 sm:p-5 md:p-6">
              <h3 className="mb-5 text-lg font-bold text-[#173f2b]">
                আমাদের অঙ্গীকার
              </h3>

              <ul className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2 sm:gap-y-5">
                {commitments.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex min-w-0 items-start gap-3"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#173f2b]">
                      <CheckCircle2
                        size={18}
                        className="text-[#efc66f]"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="pt-0.5 text-sm font-medium leading-7 text-gray-700 sm:text-base">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Button */}
            <Link
              to="/about"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#173f2b] px-6 py-4 font-bold text-white shadow-lg shadow-[#173f2b]/15 transition-all duration-300 hover:bg-[#1d5638] hover:shadow-xl sm:w-auto sm:px-8"
            >
              আরও জানুন
              <ArrowRight
                size={19}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
