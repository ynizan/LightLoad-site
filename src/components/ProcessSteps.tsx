export default function ProcessSteps() {
  const steps = [
    {
      number: 1,
      title: "Speed Audit",
      description:
        "Enter your URL. We analyze your current performance and show exactly what's slowing you down.",
      icon: <MagnifyingGlassIcon />,
    },
    {
      number: 2,
      title: "Instant Rebuild",
      description:
        "Our AI rebuilds your site as optimized static HTML. Same design, 7x faster.",
      icon: <LightningBoltIcon />,
    },
    {
      number: 3,
      title: "One-Click Deploy",
      description:
        "Deploy to Cloudflare's global edge network. Your site loads fast everywhere.",
      icon: <GlobeIcon />,
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111] mb-3 sm:mb-4">
            How migration works
          </h2>
          <p className="text-[#666] max-w-xl mx-auto text-sm sm:text-base">
            Three simple steps to a faster website.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line - hidden on mobile */}
          <div
            className="hidden md:block absolute top-24 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-transparent via-[#00FF66] to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                {/* Step number */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#111] text-white mb-5 sm:mb-6 z-10">
                  <span className="text-2xl sm:text-3xl font-bold font-mono">
                    {step.number}
                  </span>
                </div>

                {/* Icon */}
                <div className="absolute top-3 sm:top-4 left-1/2 translate-x-4 sm:translate-x-6 bg-[#00FF66] rounded-full p-1.5 sm:p-2 z-20">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold text-[#111] mb-2 sm:mb-3">
                  {step.title}
                </h3>
                <p className="text-[#666] text-sm sm:text-base max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Time note */}
        <div className="mt-10 sm:mt-16 text-center">
          <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-white rounded-full border border-gray-200 shadow-sm">
            <ClockIcon />
            <span className="text-[#111] font-medium text-sm sm:text-base">
              Most migrations complete in under{" "}
              <span className="text-[#00FF66] font-bold">5 minutes</span>
            </span>
          </div>
          <p className="mt-3 sm:mt-4 text-sm text-[#666]">No coding required.</p>
        </div>
      </div>
    </section>
  );
}

function MagnifyingGlassIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  );
}

function LightningBoltIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      className="w-5 h-5 text-[#00FF66]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}
