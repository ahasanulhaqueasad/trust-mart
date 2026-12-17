import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const FeatureCard = ({ feature }) => {
  const { icon: Icon, title, description } = feature;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative h-full min-w-0 overflow-hidden rounded-3xl border border-[#d6ad55]/20 bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#d6ad55]/50 hover:shadow-xl sm:p-6 lg:p-7"
    >
      {/* Decorative Background */}
      <div
        className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#d6ad55]/10 transition-transform duration-500 group-hover:scale-150"
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1d5638]/10 transition-all duration-300 group-hover:bg-[#173f2b] group-hover:shadow-lg sm:mb-6 sm:h-16 sm:w-16"
        aria-hidden="true"
      >
        {Icon && (
          <Icon
            size={30}
            strokeWidth={1.8}
            className="text-[#173f2b] transition-colors duration-300 group-hover:text-[#efc66f]"
          />
        )}
      </div>

      {/* Content */}
      <div className="relative min-w-0">
        <h3 className="mb-2 text-lg font-bold text-[#173f2b] transition-colors group-hover:text-[#1d5638] sm:mb-3 sm:text-xl">
          {title}
        </h3>

        <p className="text-sm leading-6 text-gray-600 sm:leading-7">
          {description}
        </p>
      </div>

      {/* Bottom Decoration */}
      <div className="relative mt-5 flex items-center justify-between border-t border-gray-100 pt-4 sm:mt-6 sm:pt-5">
        <span className="h-1 w-10 rounded-full bg-[#c99b3b]" />

        <ArrowUpRight
          size={22}
          aria-hidden="true"
          className="text-[#1d5638] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </motion.div>
  );
};

export default FeatureCard;
