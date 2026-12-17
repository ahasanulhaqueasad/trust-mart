import { motion } from "motion/react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import SEO from "../components/common/SEO";

const DirectContact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "ফোনে যোগাযোগ",
      description: "পণ্য সম্পর্কে জানতে সরাসরি কল করুন।",
      value: "01838041204",
      link: "tel:+8801838041204",
      button: "কল করুন",
      ariaLabel: "Trust Mart-এ ফোন করুন",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "পণ্যের তথ্য ও অর্ডার সম্পর্কে জানতে মেসেজ করুন।",
      value: "01838041204",
      link: "https://wa.me/8801838041204",
      button: "মেসেজ পাঠান",
      ariaLabel: "Trust Mart-কে WhatsApp-এ মেসেজ পাঠান",
    },
  ];

  return (
    <>
      <SEO
        title="যোগাযোগ করুন | Trust Mart"
        description="Trust Mart-এর সঙ্গে সরাসরি যোগাযোগ করুন। পণ্যের তথ্য, মূল্য এবং অর্ডার সম্পর্কে জানতে ফোন অথবা WhatsApp-এ আমাদের মেসেজ পাঠান।"
        path="/contact"
      />

      {/* Page Banner */}
      <section className="relative overflow-hidden bg-[#173f2b] py-14 sm:py-20 md:py-28">
        <div
          className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#efc66f]/10 blur-3xl sm:h-72 sm:w-72"
          aria-hidden="true"
        />

        <div className="container relative z-10 mx-auto w-full min-w-0 px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <MessageCircle
              size={36}
              className="mx-auto mb-5 text-[#efc66f] sm:h-[42px] sm:w-[42px]"
              aria-hidden="true"
            />

            <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              সরাসরি যোগাযোগ
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-200 sm:mt-5 sm:text-base sm:leading-8">
              আপনার প্রয়োজনীয় পণ্য সম্পর্কে জানতে আমাদের সঙ্গে সরাসরি যোগাযোগ
              করুন।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section
        className="bg-[#f5f6ef] py-14 sm:py-20 lg:py-28"
        aria-label="যোগাযোগের মাধ্যম"
      >
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
            <h2 className="text-2xl font-bold text-[#173f2b] sm:text-3xl md:text-4xl">
              যেভাবে যোগাযোগ করবেন
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base sm:leading-8">
              আপনার সুবিধামতো যেকোনো একটি মাধ্যম বেছে নিন। আমরা আপনার প্রশ্ন ও
              প্রয়োজন সম্পর্কে জানতে আগ্রহী।
            </p>
          </div>

          <div className="mx-auto grid w-full max-w-4xl min-w-0 grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              const isExternal = method.link.startsWith("https");

              return (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ y: -7 }}
                  className="min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8 md:p-10"
                >
                  <div
                    className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173f2b] sm:mb-7 sm:h-16 sm:w-16"
                    aria-hidden="true"
                  >
                    <Icon
                      size={26}
                      className="text-[#efc66f] sm:h-[30px] sm:w-[30px]"
                    />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[#173f2b] sm:text-2xl">
                    {method.title}
                  </h3>

                  <p className="mb-4 text-sm leading-7 text-gray-600 sm:mb-5">
                    {method.description}
                  </p>

                  <p className="mb-6 break-all text-lg font-bold text-[#1d5638] sm:mb-7 sm:text-xl">
                    {method.value}
                  </p>

                  <a
                    href={method.link}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={method.ariaLabel}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#173f2b] py-3.5 font-semibold text-white transition-colors hover:bg-[#1d5638]"
                  >
                    {method.button}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section
        className="bg-white py-12 sm:py-16"
        aria-label="যোগাযোগের অতিরিক্ত তথ্য"
      >
        <div className="container mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid w-full max-w-4xl min-w-0 grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2">
            <div className="flex min-w-0 items-start gap-3 rounded-2xl bg-[#f5f6ef] p-4 sm:gap-4 sm:p-7">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f2b] sm:h-12 sm:w-12"
                aria-hidden="true"
              >
                <MapPin size={23} className="text-[#efc66f]" />
              </div>

              <div className="min-w-0">
                <h3 className="text-base font-bold text-[#173f2b] sm:text-lg">
                  ঠিকানা
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  ঠিকানা জানতে আমাদের সঙ্গে যোগাযোগ করুন।
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3 rounded-2xl bg-[#f5f6ef] p-4 sm:gap-4 sm:p-7">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f2b] sm:h-12 sm:w-12"
                aria-hidden="true"
              >
                <Clock size={23} className="text-[#efc66f]" />
              </div>

              <div className="min-w-0">
                <h3 className="text-base font-bold text-[#173f2b] sm:text-lg">
                  যোগাযোগের সময়
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  প্রতিদিন সকাল ৮টা থেকে রাত ১২টা পর্যন্ত আমাদের সঙ্গে যোগাযোগ
                  করতে পারবেন।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DirectContact;
