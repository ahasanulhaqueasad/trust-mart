const SectionTitle = ({ subtitle, title, description, center = true }) => {
  return (
    <div
      className={`max-w-3xl mb-10 ${
        center ? "mx-auto text-center" : "text-left"
      }`}
    >
      {subtitle && (
        <span className="inline-flex items-center gap-2 text-xs md:text-sm font-bold tracking-wide uppercase text-[#1d5638] bg-[#d6ad55]/15 border border-[#d6ad55]/30 px-4 py-2 rounded-full mb-5">
          <span className="w-2 h-2 rounded-full bg-[#c99b3b]" />
          {subtitle}
        </span>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#173f2b] leading-tight tracking-tight">
        {title}
      </h2>

      {description && (
        <p className="text-gray-600 text-base md:text-lg leading-8 mt-4 max-w-2xl mx-auto">
          {description}
        </p>
      )}

      <div
        className={`mt-6 flex items-center gap-2 ${
          center ? "justify-center" : "justify-start"
        }`}
      >
        <span className="w-10 h-[3px] rounded-full bg-[#c99b3b]" />
        <span className="w-3 h-[3px] rounded-full bg-[#1d5638]" />
        <span className="w-6 h-[3px] rounded-full bg-[#c99b3b]" />
      </div>
    </div>
  );
};

export default SectionTitle;
