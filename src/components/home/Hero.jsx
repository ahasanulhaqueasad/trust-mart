import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Leaf,
  Sparkles,
} from "lucide-react";

const HERO_IMAGE = "/images/hero-bg.png";

const Hero = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "বিশ্বস্ত পণ্য",
      description: "যত্নসহকারে নির্বাচিত",
    },
    {
      icon: Leaf,
      title: "প্রাকৃতিক পছন্দ",
      description: "গুণগত মানকে অগ্রাধিকার",
    },
    {
      icon: Truck,
      title: "হোম ডেলিভারি",
      description: "সারা বাংলাদেশে",
    },
  ];

  return (
    <section
      aria-label="Trust Mart পরিচিতি"
      className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-[#102d20] sm:min-h-[660px] lg:min-h-[690px]"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: `url("${HERO_IMAGE}")`,
        }}
        role="img"
        aria-label="প্রাকৃতিক মধু, মৌমাছি ও ফুলের দৃশ্য"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#092719]/95 via-[#123c27]/85 to-[#123c27]/35" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#092719]/75 via-transparent to-black/10" />

      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full border border-[#f4cc73]/15 sm:h-[460px] sm:w-[460px]" />

      <div className="pointer-events-none absolute -right-16 top-24 -z-10 h-60 w-60 rounded-full border border-[#f4cc73]/15 sm:h-[350px] sm:w-[350px]" />

      <div className="container relative z-10 mx-auto w-full min-w-0 px-4 py-14 sm:px-6 sm:py-16 md:py-20 lg:px-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-3xl min-w-0"
        >
          {/* Top Badge */}
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#f4cc73]/40 bg-[#f4cc73]/10 px-3 py-2 text-[#ffe4a3] shadow-lg backdrop-blur-md sm:mb-7 sm:px-5 sm:py-2.5">
            <Sparkles size={17} className="shrink-0" />
            <span className="text-xs font-bold tracking-wide sm:text-sm">
              আপনার আস্থার প্রাকৃতিক ঠিকানা
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl font-extrabold leading-[1.4] tracking-tight text-white sm:text-4xl sm:leading-[1.35] md:text-5xl lg:text-7xl">
            প্রকৃতির বিশুদ্ধতা,
            <span className="mt-2 block text-[#f4cc73]">
              আপনার প্রতিদিনের আয়োজনে
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:mt-6 sm:text-base sm:leading-8 md:leading-9 lg:text-lg">
            মধু থেকে শুরু করে দৈনন্দিন প্রয়োজনীয় পণ্য—বিশ্বস্ততা ও মানের গুরুত্ব
            দিয়ে আপনার জন্য সাজানো আমাদের সংগ্রহ। আপনার পছন্দের পণ্যটি অর্ডার
            করুন সহজেই Trust Mart থেকে।
          </p>

          {/* Trust Points */}
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold text-white/90 sm:mt-7 sm:gap-x-6 sm:text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="shrink-0 text-[#f4cc73]" />
              মানসম্মত পণ্য
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="shrink-0 text-[#f4cc73]" />
              যত্নসহকারে প্যাকেজিং
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="shrink-0 text-[#f4cc73]" />
              সহজ অর্ডার
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              to="/products"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#f4cc73] px-5 py-3.5 text-sm font-extrabold text-[#173c26] shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#ffdf94] hover:shadow-2xl sm:min-h-14 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              আমাদের পণ্য দেখুন
              <ArrowRight
                size={20}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <a
              href="https://wa.me/8801838041204"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp-এ যোগাযোগ করুন"
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-white/50 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#173c26] sm:min-h-14 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              <MessageCircle size={20} className="shrink-0" />
              যোগাযোগ করুন
            </a>
          </div>

          {/* Brand Tagline */}
          <div className="mt-7 flex items-center gap-3 sm:mt-9">
            <div className="h-10 w-1 shrink-0 rounded-full bg-[#f4cc73]" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold tracking-wide text-[#f4cc73]">
                TRUST MART
              </p>
              <p className="mt-1 text-xs font-medium leading-6 text-white/75 sm:text-sm">
                বিশ্বাস, গুণগত মান ও যত্নের প্রতিশ্রুতি
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Feature Cards */}
        <div className="mt-10 grid w-full max-w-3xl grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.35 + index * 0.12,
                }}
                className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 text-white shadow-lg backdrop-blur-md sm:p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f4cc73]/15 text-[#f4cc73]">
                  <Icon size={22} />
                </div>

                <div className="min-w-0">
                  <h2 className="text-sm font-extrabold">{feature.title}</h2>
                  <p className="mt-1 text-xs text-white/65">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Gold Line */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#f4cc73] to-transparent" />
    </section>
  );
};

export default Hero;
