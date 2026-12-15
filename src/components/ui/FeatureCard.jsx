import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const FeatureCard = ({ feature }) => {
  const { icon: Icon, title, description } = feature;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden bg-white p-7 rounded-3xl border border-[#d6ad55]/20 shadow-sm hover:shadow-xl hover:border-[#d6ad55]/50 transition-all duration-300"
    >
      {/* Decorative Background */}
      <div
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#d6ad55]/10 group-hover:scale-150 transition-transform duration-500"
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className="relative w-16 h-16 rounded-2xl bg-[#1d5638]/10 flex items-center justify-center mb-6 group-hover:bg-[#173f2b] group-hover:shadow-lg transition-all duration-300"
        aria-hidden="true"
      >
        {Icon && (
          <Icon
            size={30}
            strokeWidth={1.8}
            className="text-[#173f2b] group-hover:text-[#efc66f] transition-colors duration-300"
          />
        )}
      </div>

      {/* Content */}
      <div className="relative">
        <h3 className="text-xl font-bold text-[#173f2b] mb-3 group-hover:text-[#1d5638] transition-colors">
          {title}
        </h3>

        <p className="text-gray-600 text-sm leading-7">{description}</p>
      </div>

      {/* Bottom Decoration */}
      <div className="relative mt-6 pt-5 border-t border-gray-100 flex items-center justify-between">
        <span className="w-10 h-1 rounded-full bg-[#c99b3b]" />

        <ArrowUpRight
          size={22}
          aria-hidden="true"
          className="text-[#1d5638] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
        />
      </div>
    </motion.div>
  );
};

export default FeatureCard;
