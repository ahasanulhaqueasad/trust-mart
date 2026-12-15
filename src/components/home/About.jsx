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
      className="relative overflow-hidden py-20 lg:py-28 bg-white"
      aria-labelledby="about-section-title"
    >
      {/* Decorative Background */}
      <div
        className="absolute -top-24 -right-24 w-80 h-80 bg-[#d6ad55]/10 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div
              className="absolute -top-5 -left-5 w-32 h-32 bg-[#efc66f]/25 rounded-full blur-2xl"
              aria-hidden="true"
            />

            <div className="relative p-3 bg-[#f5f6ef] rounded-[2rem] border border-[#d6ad55]/30">
              <img
                src="/images/packaging.png"
                alt="Trust Mart-এর পণ্য যত্নসহকারে প্যাকেজিং করার দৃশ্য"
                title="Trust Mart-এর যত্নশীল প্যাকেজিং"
                width="600"
                height="470"
                className="relative w-full h-[350px] md:h-[470px] object-cover rounded-[1.5rem] shadow-lg"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute top-7 right-7 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2">
                <ShieldCheck size={22} className="text-[#1d5638]" />
                <span className="text-sm font-bold text-[#173f2b]">
                  যত্নশীল সেবা
                </span>
              </div>
            </div>

            {/* Brand Card */}
            <div className="absolute -bottom-6 -right-2 md:-right-6 bg-gradient-to-br from-[#173f2b] to-[#102e20] text-white p-5 md:p-7 rounded-2xl shadow-xl border border-[#efc66f]/30">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={17} className="text-[#efc66f]" />
                <span className="text-xs font-semibold text-[#efc66f]">
                  OUR PROMISE
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-extrabold text-white">
                Trust Mart
              </h3>

              <p className="text-sm text-gray-200 mt-1">
                বিশুদ্ধতার বিশ্বস্ত ঠিকানা
              </p>

              <div className="w-10 h-1 rounded-full bg-[#c99b3b] mt-4" />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="pt-5 lg:pt-0"
          >
            <SectionTitle
              subtitle="আমাদের সম্পর্কে"
              title="কেন Trust Mart?"
              description="Trust Mart একটি গ্রাহককেন্দ্রিক অনলাইন কেনাকাটার উদ্যোগ। আমাদের লক্ষ্য হলো প্রয়োজনীয় পণ্য কেনাকাটাকে সহজ, স্বাচ্ছন্দ্যময় ও তথ্যনির্ভর করে তোলা।"
              center={false}
            />

            <p className="text-gray-600 leading-8 mb-8">
              আমরা মনে করি, কেনাকাটার ক্ষেত্রে পণ্যের তথ্য, গ্রাহকের সঙ্গে
              যোগাযোগ এবং প্যাকেজিংয়ের যত্ন অত্যন্ত গুরুত্বপূর্ণ। তাই প্রতিটি
              ক্ষেত্রে দায়িত্বশীলভাবে কাজ করার চেষ্টা করি।
            </p>

            {/* Commitments */}
            <div className="bg-[#f8f9f4] border border-[#d6ad55]/20 rounded-2xl p-5 md:p-6 mb-9">
              <h3 className="text-[#173f2b] font-bold text-lg mb-5">
                আমাদের অঙ্গীকার
              </h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">
                {commitments.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#173f2b] flex items-center justify-center shrink-0">
                      <CheckCircle2
                        size={18}
                        className="text-[#efc66f]"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="text-gray-700 font-medium text-sm md:text-base leading-7 pt-0.5">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Button */}
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 bg-[#173f2b] hover:bg-[#1d5638] text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-[#173f2b]/15 hover:shadow-xl transition-all duration-300"
            >
              আরও জানুন
              <ArrowRight
                size={19}
                aria-hidden="true"
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
