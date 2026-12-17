import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Heart,
  Leaf,
  ShieldCheck,
  Info,
  Sparkles,
  Droplets,
  Utensils,
} from "lucide-react";

const ProductBenefits = () => {
  const [activeTab, setActiveTab] = useState("honey");

  const tabs = [
    { id: "honey", label: "মধু ও কালোজিরা", icon: "🍯" },
    { id: "ghee", label: "দেশি ঘি", icon: "🧈" },
  ];

  const honeyBenefits = [
    {
      icon: Sparkles,
      title: "আল্লাহর বিশেষ নেয়ামত",
      description:
        "মধু ও কালোজিরা মহান আল্লাহর দেওয়া মূল্যবান নেয়ামত। পবিত্র কুরআন ও সহিহ হাদিসে এগুলোর উল্লেখ রয়েছে।",
    },
    {
      icon: Heart,
      title: "প্রাকৃতিক শক্তির উৎস",
      description:
        "মধুতে প্রাকৃতিক শর্করা রয়েছে, যা শরীরে শক্তি জোগাতে সাহায্য করে।",
    },
    {
      icon: Leaf,
      title: "অ্যান্টিঅক্সিডেন্ট উপাদান",
      description:
        "মধুতে কিছু অ্যান্টিঅক্সিডেন্ট উপাদান রয়েছে, যা শরীরের জন্য উপকারী হতে পারে।",
    },
    {
      icon: ShieldCheck,
      title: "কাশির উপশমে সহায়ক",
      description: "কিছু ক্ষেত্রে কাশির উপশমে মধু সহায়ক হতে পারে।",
    },
    {
      icon: Droplets,
      title: "কালোজিরার প্রাকৃতিক উপাদান",
      description:
        "কালোজিরায় বিভিন্ন উপকারী প্রাকৃতিক উপাদান রয়েছে। এটি পুষ্টিকর খাদ্য হিসেবে গ্রহণ করা যায়।",
    },
    {
      icon: Utensils,
      title: "দৈনন্দিন খাদ্যতালিকায়",
      description:
        "মধু ও কালোজিরা পরিমিত পরিমাণে দৈনন্দিন খাদ্যতালিকার অংশ হতে পারে।",
    },
  ];

  const gheeBenefits = [
    {
      icon: Sparkles,
      title: "শক্তির উৎস",
      description: "ঘিতে থাকা ফ্যাট শরীরকে শক্তি জোগাতে সাহায্য করে।",
    },
    {
      icon: Heart,
      title: "ফ্যাট-দ্রবণীয় ভিটামিন",
      description:
        "ঘিতে ভিটামিন A, E ও K থাকতে পারে, যা শরীরের বিভিন্ন কাজে ভূমিকা রাখে।",
    },
    {
      icon: Utensils,
      title: "খাবারের স্বাদ ও সুগন্ধ",
      description: "ঘি খাবারের স্বাদ ও সুগন্ধ বাড়াতে ব্যবহার করা হয়।",
    },
    {
      icon: Leaf,
      title: "পুষ্টি উপাদান শোষণে সহায়ক",
      description:
        "ঘিতে থাকা ফ্যাট কিছু ফ্যাট-দ্রবণীয় পুষ্টি উপাদান শোষণে সহায়তা করে।",
    },
    {
      icon: ShieldCheck,
      title: "ঐতিহ্যবাহী দুগ্ধজাত খাবার",
      description:
        "দুধ থেকে তৈরি ঘি বহু বছর ধরে আমাদের খাদ্যাভ্যাস ও ঐতিহ্যের অংশ।",
    },
    {
      icon: Droplets,
      title: "সুষম খাদ্যতালিকার অংশ",
      description: "পরিমিত পরিমাণে ঘি সুষম খাদ্যতালিকার অংশ হতে পারে।",
    },
  ];

  const isHoney = activeTab === "honey";
  const benefits = isHoney ? honeyBenefits : gheeBenefits;

  return (
    <section
      className="relative overflow-hidden bg-[#f5f6ef] py-14 sm:py-16 lg:py-28"
      aria-label="মধু, কালোজিরা ও ঘি সম্পর্কে তথ্য"
    >
      {/* Decorative Background */}
      <div
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#d6ad55]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#1d5638]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-9 w-full max-w-3xl text-center sm:mb-12"
        >
          <span className="mb-4 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[#d6ad55]/30 bg-[#d6ad55]/15 px-3 py-2 text-xs font-bold tracking-wide text-[#1d5638] sm:mb-5 sm:px-5 sm:text-sm">
            <Sparkles size={15} className="shrink-0 text-[#b8892d]" />
            ইসলাম ও পুষ্টির আলোকে
          </span>

          <h2 className="text-2xl font-extrabold leading-tight text-[#173f2b] sm:text-3xl md:text-4xl lg:text-5xl">
            আমাদের পণ্য সম্পর্কে জানুন
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600 sm:mt-5 sm:text-base sm:leading-8 md:text-lg">
            পবিত্র কুরআন, সহিহ হাদিস ও পুষ্টিবিষয়ক তথ্যের আলোকে মধু, কালোজিরা ও
            ঘি সম্পর্কে বিস্তারিত জানুন।
          </p>

          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="h-[3px] w-10 rounded-full bg-[#c99b3b]" />
            <span className="h-[3px] w-3 rounded-full bg-[#173f2b]" />
            <span className="h-[3px] w-6 rounded-full bg-[#c99b3b]" />
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div
          className="mb-8 flex flex-col justify-center gap-3 sm:mb-10 sm:flex-row sm:flex-wrap"
          role="group"
          aria-label="পণ্যের বিভাগ নির্বাচন করুন"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`flex w-full items-center justify-center gap-3 rounded-2xl border px-5 py-3 font-bold transition-all duration-300 sm:w-auto sm:px-6 sm:py-3.5 ${
                activeTab === tab.id
                  ? "border-[#173f2b] bg-[#173f2b] text-white shadow-lg shadow-[#173f2b]/20"
                  : "border-gray-200 bg-white text-gray-600 hover:border-[#c99b3b] hover:text-[#173f2b]"
              }`}
            >
              <span className="text-2xl" aria-hidden="true">
                {tab.icon}
              </span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="mx-auto w-full max-w-5xl min-w-0"
          >
            <div className="overflow-hidden rounded-2xl border border-[#d6ad55]/20 bg-white shadow-xl sm:rounded-3xl">
              {/* Content Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#173f2b] via-[#1d5638] to-[#102e20] px-4 py-9 text-center sm:px-6 sm:py-12 md:px-12 md:py-14">
                <div
                  className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#efc66f]/10 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-white/5 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div
                    className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#efc66f] text-3xl shadow-xl shadow-black/10 sm:mb-6 sm:h-20 sm:w-20 sm:rounded-3xl sm:text-4xl"
                    aria-hidden="true"
                  >
                    {isHoney ? "🍯" : "🧈"}
                  </div>

                  <h3 className="text-xl font-extrabold leading-snug text-white sm:text-2xl md:text-3xl">
                    {isHoney
                      ? "মধু ও কালোজিরা আমাদের কেন খাওয়া উচিত?"
                      : "ঘি আমাদের কেন খাওয়া উচিত?"}
                  </h3>

                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-200 sm:mt-4 sm:text-base sm:leading-8">
                    {isHoney
                      ? "পবিত্র আল-কুরআন ও সহিহ হাদিসের আলোকে মধু ও কালোজিরার মর্যাদা ও উপকারিতা জানুন।"
                      : "পবিত্র আল-কুরআন ও ইসলামের আলোকে ঘির গুরুত্ব এবং পুষ্টিগুণ সম্পর্কে জানুন।"}
                  </p>

                  <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#efc66f]" />
                </div>
              </div>

              <div className="p-4 sm:p-6 md:p-12">
                {/* Religious Reference */}
                <div className="rounded-xl border border-[#d6ad55]/30 border-l-4 border-l-[#c99b3b] bg-[#f5f6ef] p-4 sm:rounded-2xl sm:p-6 md:p-9">
                  <div className="mb-5 flex min-w-0 items-center gap-3 sm:mb-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173f2b] sm:h-11 sm:w-11">
                      <BookOpen
                        size={23}
                        className="text-[#efc66f]"
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="text-base font-bold leading-snug text-[#173f2b] sm:text-lg md:text-xl">
                      {isHoney
                        ? "পবিত্র কুরআন ও সহিহ হাদিসের বাণী"
                        : "পবিত্র আল-কুরআনে দুধ সম্পর্কে"}
                    </h4>
                  </div>

                  {isHoney ? (
                    <div className="space-y-7 sm:space-y-8">
                      <div>
                        <h5 className="mb-3 font-bold text-[#1d5638]">
                          ১. মধু সম্পর্কে পবিত্র আল-কুরআনের বাণী
                        </h5>

                        <p className="mb-4 text-sm text-gray-600">
                          সূরা আন-নাহল, আয়াত ৬৮-৬৯
                        </p>

                        <div className="space-y-5">
                          <div>
                            <span className="mb-3 inline-block rounded-full bg-[#173f2b] px-3 py-1 text-xs text-white">
                              আয়াত ৬৮
                            </span>

                            <p className="text-sm leading-7 text-gray-700 sm:text-base sm:leading-8">
                              তোমার রব মৌমাছিকে নির্দেশ দিয়েছেন, তোমরা পাহাড়ে,
                              গাছে এবং মানুষ যেসব মাচা তৈরি করে, সেসব স্থানে ঘর
                              তৈরি করো।
                            </p>
                          </div>

                          <div>
                            <span className="mb-3 inline-block rounded-full bg-[#173f2b] px-3 py-1 text-xs text-white">
                              আয়াত ৬৯
                            </span>

                            <p className="text-sm leading-7 text-gray-700 sm:text-base sm:leading-8">
                              অতঃপর প্রত্যেক ফল থেকে আহার করো এবং তোমার রবের সহজ
                              করে দেওয়া পথে চল। তার পেট থেকে বিভিন্ন রঙের পানীয়
                              নির্গত হয়, যাতে মানুষের জন্য রয়েছে আরোগ্য। নিশ্চয়ই
                              এতে চিন্তাশীল সম্প্রদায়ের জন্য নিদর্শন রয়েছে।
                            </p>
                          </div>
                        </div>

                        <p className="mt-4 text-right text-xs text-gray-500 sm:text-sm">
                          — সূরা আন-নাহল: ৬৮-৬৯ (অর্থানুবাদ)
                        </p>
                      </div>

                      <div className="border-t border-gray-200" />

                      <div>
                        <h5 className="mb-4 font-bold text-[#1d5638]">
                          ২. কালোজিরা সম্পর্কে রাসূলুল্লাহ (সা.)-এর বাণী
                        </h5>

                        <p className="mb-4 text-sm text-gray-600">
                          হযরত আবু হুরায়রা (রা.) থেকে বর্ণিত।
                        </p>

                        <div className="rounded-xl border border-[#d6ad55]/20 bg-white p-4 text-center sm:p-5">
                          <p
                            dir="rtl"
                            lang="ar"
                            className="text-xl font-semibold leading-[2.2] text-[#173f2b] sm:text-2xl md:text-3xl"
                          >
                            فِي الْحَبَّةِ السَّوْدَاءِ شِفَاءٌ مِنْ كُلِّ دَاءٍ
                            إِلَّا السَّامَ
                          </p>
                        </div>

                        <h6 className="mb-2 mt-5 font-semibold text-[#173f2b]">
                          বাংলা অর্থ:
                        </h6>

                        <p className="text-sm leading-7 text-gray-700 sm:text-base sm:leading-8">
                          “কালোজিরায় মৃত্যু ছাড়া সকল রোগের আরোগ্য রয়েছে।”
                        </p>

                        <p className="mt-4 text-right text-xs text-gray-500 sm:text-sm">
                          — সহিহ বুখারি: ৫৬৮৮
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h5 className="mb-4 font-bold text-[#1d5638]">
                        সূরা আন-নাহল, আয়াত ৬৬
                      </h5>

                      <div className="mb-5 rounded-xl border border-[#d6ad55]/20 bg-white p-4 sm:p-5">
                        <p
                          dir="rtl"
                          lang="ar"
                          className="text-xl leading-[2.2] text-center text-[#173f2b] sm:text-2xl md:text-3xl"
                        >
                          وَإِنَّ لَكُمْ فِي الْأَنْعَامِ لَعِبْرَةً ۖ
                          نُّسْقِيكُم مِّمَّا فِي بُطُونِهِ مِن بَيْنِ فَرْثٍ
                          وَدَمٍ لَّبَنًا خَالِصًا سَآئِغًا لِّلشَّارِبِينَ
                        </p>
                      </div>

                      <h6 className="mb-2 font-semibold text-[#173f2b]">
                        বাংলা অর্থ:
                      </h6>

                      <p className="text-sm leading-7 text-gray-700 sm:text-base sm:leading-8">
                        “আর নিশ্চয়ই তোমাদের জন্য গবাদিপশুর মধ্যে রয়েছে শিক্ষা।
                        তাদের পেটের গোবর ও রক্তের মধ্য থেকে আমি তোমাদের পান করাই
                        বিশুদ্ধ দুধ, যা পানকারীদের জন্য সুস্বাদু।”
                      </p>

                      <p className="mt-5 text-right text-xs text-gray-500 sm:text-sm">
                        — সূরা আন-নাহল: ৬৬ (অর্থানুবাদ)
                      </p>

                      <div className="mt-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-5">
                        <p className="text-sm leading-7 text-gray-600">
                          পবিত্র কুরআনে সরাসরি ঘি খাওয়ার বিষয়ে নির্দিষ্ট কোনো
                          আয়াত নেই। তবে এই আয়াতে দুধের নেয়ামতের কথা উল্লেখ করা
                          হয়েছে। ঘি দুধ থেকে তৈরি একটি দুগ্ধজাত খাবার।
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Benefits */}
                <div className="mt-10 sm:mt-14">
                  <div className="mb-7 text-center sm:mb-9">
                    <p className="mb-3 text-sm font-bold text-[#b8892d]">
                      {isHoney ? "মধু ও কালোজিরার উপকারিতা" : "ঘির পুষ্টিগুণ"}
                    </p>

                    <h4 className="text-xl font-extrabold text-[#173f2b] sm:text-2xl md:text-3xl">
                      {isHoney ? "মধু ও কালোজিরা কেন খাবেন?" : "ঘি কেন খাবেন?"}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                    {benefits.map((benefit, index) => {
                      const Icon = benefit.icon;

                      return (
                        <motion.div
                          key={benefit.title}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.07,
                          }}
                          className="group flex min-w-0 gap-3 rounded-2xl border border-transparent bg-[#f8f9f4] p-4 transition-all duration-300 hover:border-[#d6ad55]/40 hover:bg-[#fffdf7] hover:shadow-lg sm:gap-4 sm:p-5"
                        >
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173f2b] transition-colors duration-300 group-hover:bg-[#c99b3b] sm:h-12 sm:w-12"
                            aria-hidden="true"
                          >
                            <Icon
                              size={23}
                              className="text-[#efc66f] transition-colors group-hover:text-white"
                            />
                          </div>

                          <div className="min-w-0">
                            <h5 className="mb-2 text-sm font-bold leading-snug text-[#173f2b] sm:text-base">
                              {benefit.title}
                            </h5>

                            <p className="text-sm leading-7 text-gray-600">
                              {benefit.description}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Ghee Selection Tips */}
                {!isHoney && (
                  <div className="mt-8 rounded-2xl border border-[#d6ad55]/30 bg-[#f5f6ef] p-4 sm:mt-10 sm:p-6">
                    <h4 className="mb-5 text-base font-bold text-[#173f2b] sm:text-lg">
                      খাঁটি ঘি কেন বেছে নেবেন?
                    </h4>

                    <ul className="space-y-3 text-sm leading-7 text-gray-700">
                      <li>
                        ✓ ভেজালমুক্ত ও বিশুদ্ধ খাবার বেছে নেওয়ার চেষ্টা করুন।
                      </li>
                      <li>✓ ঘির উৎস ও উৎপাদন প্রক্রিয়া সম্পর্কে জানুন।</li>
                      <li>✓ পণ্যের মান ও সংরক্ষণের বিষয়ে সচেতন থাকুন।</li>
                      <li>✓ প্রয়োজন অনুযায়ী পরিমিত পরিমাণে গ্রহণ করুন।</li>
                    </ul>
                  </div>
                )}

                {/* Trust Mart Message */}
                <div className="mt-10 text-center sm:mt-14">
                  <h4 className="mb-4 text-xl font-extrabold text-[#173f2b] sm:text-2xl">
                    Trust Mart-এর পক্ষ থেকে
                  </h4>

                  <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                    আল্লাহর দেওয়া নেয়ামত গ্রহণ করুন। বিশুদ্ধ খাবার বেছে নিন এবং
                    নিজের ও পরিবারের খাদ্যাভ্যাসের প্রতি যত্নশীল হোন। খাবার
                    কেনার আগে পণ্যের মান ও উৎস সম্পর্কে সচেতন থাকুন।
                  </p>

                  <div className="mt-7 inline-block max-w-full rounded-2xl bg-gradient-to-br from-[#173f2b] to-[#102e20] px-7 py-5 shadow-lg sm:px-10 sm:py-6">
                    <p className="text-2xl font-extrabold text-[#efc66f]">
                      Trust Mart
                    </p>

                    <p className="mt-2 text-sm text-white">
                      Pure Trust, Better Life.
                    </p>

                    <div className="mx-auto my-3 h-1 w-10 rounded-full bg-[#c99b3b]" />

                    <p className="text-sm text-gray-300">
                      বিশুদ্ধতার বিশ্বস্ত ঠিকানা
                    </p>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-8 flex min-w-0 items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:mt-10 sm:p-5">
                  <Info
                    size={22}
                    className="mt-1 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />

                  <p className="min-w-0 text-sm leading-7 text-gray-700">
                    <strong>বিশেষ সতর্কতা:</strong>{" "}
                    {isHoney
                      ? "কুরআনে মধুর মধ্যে আরোগ্যের কথা বলা হয়েছে এবং কালোজিরা সম্পর্কে সহিহ হাদিস রয়েছে। তবে এক বছরের কম বয়সী শিশুকে কখনো মধু খাওয়াবেন না।"
                      : "ঘিতে স্যাচুরেটেড ফ্যাট বেশি থাকে। তাই অতিরিক্ত ঘি খাওয়া উচিত নয়। হৃদ্‌রোগ বা উচ্চ কোলেস্টেরলের সমস্যা থাকলে চিকিৎসক বা পুষ্টিবিদের পরামর্শ অনুযায়ী গ্রহণ করুন।"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProductBenefits;
