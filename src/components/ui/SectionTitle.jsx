const SectionTitle = ({ subtitle, title, description, center = true }) => {
  return (
    <div
      className={`mb-8 w-full min-w-0 sm:mb-10 ${
        center ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left"
      }`}
    >
      {subtitle && (
        <span className="mb-4 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#d6ad55]/30 bg-[#d6ad55]/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#1d5638] sm:mb-5 sm:px-4 sm:py-2 sm:text-sm">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#c99b3b]" />
          {subtitle}
        </span>
      )}

      <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#173f2b] sm:text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3 max-w-2xl text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base sm:leading-8 md:text-lg ${
            center ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}

      <div
        className={`mt-5 flex items-center gap-2 sm:mt-6 ${
          center ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-[3px] w-10 rounded-full bg-[#c99b3b]" />
        <span className="h-[3px] w-3 rounded-full bg-[#1d5638]" />
        <span className="h-[3px] w-6 rounded-full bg-[#c99b3b]" />
      </div>
    </div>
  );
};

export default SectionTitle;
