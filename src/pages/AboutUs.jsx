import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Target,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import SEO from "../components/common/SEO";
import SectionTitle from "../components/ui/SectionTitle";

const AboutUs = () => {
  const commitments = [
    "গ্রাহকের প্রয়োজন ও মতামতকে গুরুত্ব দেওয়া",
    "পণ্যের সঠিক তথ্য তুলে ধরার চেষ্টা করা",
    "প্যাকেজিংয়ের ক্ষেত্রে যত্নশীল থাকা",
    "গ্রাহকের সঙ্গে সরাসরি যোগাযোগের সুযোগ রাখা",
  ];

  const values = [
    {
      icon: Target,
      title: "আমাদের লক্ষ্য",
      description:
        "গ্রাহকদের প্রয়োজনীয় পণ্য কেনাকাটায় সহজ ও স্বাচ্ছন্দ্যময় অভিজ্ঞতা দিতে কাজ করা।",
    },
    {
      icon: HeartHandshake,
      title: "আমাদের অঙ্গীকার",
      description:
        "গ্রাহকের প্রয়োজন, প্রশ্ন ও মতামতকে গুরুত্ব দিয়ে দায়িত্বশীলভাবে সেবা দেওয়া।",
    },
    {
      icon: ShieldCheck,
      title: "আমাদের মূল্যবোধ",
      description:
        "পণ্যের তথ্য, যোগাযোগ এবং প্যাকেজিংয়ে স্বচ্ছতা ও যত্নকে গুরুত্ব দেওয়া।",
    },
  ];

  return (
    <>
      <SEO
        title="আমাদের সম্পর্কে | Trust Mart"
        description="Trust Mart-এর লক্ষ্য, উদ্দেশ্য ও কার্যক্রম সম্পর্কে জানুন। গ্রাহকদের জন্য সহজ ও স্বাচ্ছন্দ্যময় অনলাইন কেনাকাটার অভিজ্ঞতা তৈরি করাই আমাদের লক্ষ্য।"
        path="/about"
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
            <p className="mb-3 text-sm font-semibold text-[#efc66f] sm:mb-4 sm:text-base">
              আমাদের পরিচিতি
            </p>

            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              আমাদের সম্পর্কে
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-200 sm:mt-5 sm:text-base sm:leading-8">
              Trust Mart-এর লক্ষ্য, উদ্দেশ্য ও কাজের ধরন সম্পর্কে বিস্তারিত
              জানুন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section
        className="bg-white py-14 sm:py-16 lg:py-28"
        aria-label="Trust Mart সম্পর্কে বিস্তারিত"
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
                src="/images/hero-bg.png"
                alt="Trust Mart-এর অনলাইন শপিং ও পণ্যের পরিচিতি"
                title="Trust Mart - বিশ্বস্ত অনলাইন শপিং"
                loading="lazy"
                decoding="async"
                className="h-[280px] w-full rounded-2xl object-cover shadow-xl sm:h-[380px] sm:rounded-3xl md:h-[470px]"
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
                subtitle="Trust Mart"
                title="বিশুদ্ধতার বিশ্বস্ত ঠিকানা"
                description="Trust Mart একটি গ্রাহককেন্দ্রিক অনলাইন কেনাকাটার উদ্যোগ। আমরা দৈনন্দিন প্রয়োজনীয় পণ্য কেনাকাটাকে সহজ ও স্বাচ্ছন্দ্যময় করে তুলতে কাজ করছি।"
                center={false}
              />

              <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                আমাদের কাছে ভালো কেনাকাটার অভিজ্ঞতা মানে শুধু পণ্য কেনা নয়; বরং
                পণ্যের তথ্য জানা, প্রয়োজন অনুযায়ী যোগাযোগ করা এবং যত্নসহকারে
                পণ্য গ্রহণের সুযোগ পাওয়া।
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base sm:leading-8">
                এই বিষয়গুলোকে গুরুত্ব দিয়েই আমরা গ্রাহকদের সঙ্গে দীর্ঘমেয়াদি
                আস্থার সম্পর্ক গড়ে তুলতে আগ্রহী।
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#173f2b] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d5638] sm:mt-8 sm:w-auto sm:px-7 sm:text-base"
              >
                আমাদের পণ্য দেখুন
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission and Values */}
      <section className="bg-[#f5f6ef] py-14 sm:py-16 lg:py-24">
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="আমাদের লক্ষ্য ও মূল্যবোধ"
            title="যে বিষয়গুলোকে আমরা গুরুত্ব দিই"
            description="গ্রাহকের আস্থা অর্জন এবং ভালো কেনাকাটার অভিজ্ঞতা দেওয়ার লক্ষ্যে আমাদের কাজের মূল ভিত্তি।"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  whileHover={{ y: -7 }}
                  className="min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7 lg:p-8"
                >
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173f2b] sm:mb-6 sm:h-14 sm:w-14"
                    aria-hidden="true"
                  >
                    <Icon size={27} className="text-[#efc66f]" />
                  </div>

                  <h3 className="mb-2 text-lg font-bold text-[#173f2b] sm:mb-3 sm:text-xl">
                    {value.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Commitments */}
      <section className="bg-white py-14 sm:py-16 lg:py-24">
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-3xl min-w-0 text-center">
            <SectionTitle
              subtitle="আমাদের অঙ্গীকার"
              title="গ্রাহকের আস্থাই আমাদের গুরুত্ব"
              description="প্রতিটি গ্রাহকের সঙ্গে ভালো সম্পর্ক গড়ে তুলতে আমরা যেসব বিষয় অনুসরণ করার চেষ্টা করি।"
            />

            <ul className="space-y-4 rounded-2xl bg-[#f5f6ef] p-5 text-left sm:space-y-5 sm:rounded-3xl sm:p-8 md:p-10">
              {commitments.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex min-w-0 items-start gap-3"
                >
                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0 text-[#1d5638]"
                    aria-hidden="true"
                  />

                  <span className="min-w-0 break-words text-sm font-medium leading-7 text-gray-700 sm:text-base">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
