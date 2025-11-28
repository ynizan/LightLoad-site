export default function ExplainerSection() {
  const reasons = [
    {
      icon: <CodeIcon />,
      title: "Bloated JavaScript",
      description:
        "AI builders generate massive React bundles—often 2-5MB of JavaScript. Your visitors download an entire application just to see a landing page.",
      comparison: {
        before: "2.5MB",
        after: "50KB",
        label: "Bundle size",
      },
    },
    {
      icon: <ImageIcon />,
      title: "No Image Optimization",
      description:
        "Uncompressed images, no lazy loading, no modern formats. A single hero image can be 3MB instead of 100KB.",
      comparison: {
        before: "3MB",
        after: "100KB",
        label: "Image size",
      },
    },
    {
      icon: <ServerIcon />,
      title: "Server-Side Overhead",
      description:
        "Every page request hits a server, waits for computation, then sends HTML. Static sites serve pre-built pages from edge locations worldwide.",
      comparison: {
        before: "500ms",
        after: "20ms",
        label: "Server response",
      },
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111] mb-3 sm:mb-4">
            Why your AI-built site is slow
          </h2>
          <p className="text-[#666] text-base sm:text-lg max-w-2xl mx-auto">
            (It&apos;s not your fault)
          </p>
          <p className="text-[#666] mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            AI website builders optimize for build speed, not load speed.
            Here&apos;s what&apos;s happening under the hood.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Icon */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-[#111] flex items-center justify-center mb-4 sm:mb-6 text-white">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-[#111] mb-2 sm:mb-3">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-[#666] text-sm sm:text-base mb-4 sm:mb-6">{reason.description}</p>

              {/* Comparison visual */}
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-[#666] uppercase tracking-wider mb-3">
                  {reason.comparison.label}
                </p>
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <div className="flex-1 text-center">
                    <p className="text-base sm:text-xl font-bold text-[#DC2626] tabular-nums">
                      {reason.comparison.before}
                    </p>
                    <p className="text-xs text-[#666]">Them</p>
                  </div>
                  <div className="text-[#666]" aria-hidden="true">
                    <ArrowRightIcon />
                  </div>
                  <div className="flex-1 text-center">
                    <p className="text-base sm:text-xl font-bold text-[#00FF66] tabular-nums">
                      {reason.comparison.after}
                    </p>
                    <p className="text-xs text-[#666]">Us</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[#111] font-semibold mt-10 sm:mt-12 text-base sm:text-lg">
          We fix all of this.{" "}
          <span className="text-[#00FF66]">Same design, optimized output.</span>
        </p>
      </div>
    </section>
  );
}

function CodeIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
      />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 5l7 7m0 0l-7 7m7-7H3"
      />
    </svg>
  );
}
