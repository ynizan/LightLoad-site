export default function GoogleSection() {
  const metrics = [
    {
      name: "LCP",
      fullName: "Largest Contentful Paint",
      description: "How long until your main content appears",
      good: "< 2.5s",
      poor: "> 4s",
      yourSite: "20s",
    },
    {
      name: "INP",
      fullName: "Interaction to Next Paint",
      description: "How long until the page responds to clicks",
      good: "< 200ms",
      poor: "> 500ms",
      yourSite: "~800ms",
    },
    {
      name: "CLS",
      fullName: "Cumulative Layout Shift",
      description: "How much the page jumps around while loading",
      good: "< 0.1",
      poor: "> 0.25",
      yourSite: "0.4",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111] mb-3 sm:mb-4">
            Google is penalizing slow sites
          </h2>
          <p className="text-[#666] max-w-2xl mx-auto text-sm sm:text-base">
            Here&apos;s how Core Web Vitals affect your rankings.
          </p>
        </div>

        {/* Timeline announcement */}
        <div className="bg-[#111] text-white rounded-lg p-4 sm:p-6 mb-10 sm:mb-12 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <span className="px-3 py-1 bg-[#00FF66] text-[#111] rounded font-mono text-sm font-bold whitespace-nowrap">
            March 2024
          </span>
          <p className="text-sm sm:text-base">
            Google confirms Core Web Vitals remain a ranking signal. INP
            replaces FID as the new responsiveness metric.
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {metrics.map((metric) => (
            <div
              key={metric.name}
              className="border border-gray-200 rounded-xl p-5 sm:p-6 hover:border-[#00FF66] transition-colors"
            >
              {/* Metric name */}
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl font-bold font-mono text-[#111]">
                  {metric.name}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#666] mb-1">{metric.fullName}</p>
              <p className="text-sm sm:text-base text-[#111] mb-4 sm:mb-6">{metric.description}</p>

              {/* Thresholds */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-[#666]">Good</span>
                  <span className="font-mono font-semibold text-[#00FF66]">
                    {metric.good}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#666]">Poor</span>
                  <span className="font-mono font-semibold text-[#DC2626]">
                    {metric.poor}
                  </span>
                </div>
                <div className="h-px bg-gray-200 my-3" />
                <div className="flex justify-between items-center">
                  <span className="text-[#666]">Your Bolt site</span>
                  <span className="font-mono font-bold text-[#DC2626]">
                    {metric.yourSite} <span aria-hidden="true">&#128556;</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quote callout */}
        <blockquote className="relative bg-[#FAFAFA] rounded-xl p-6 sm:p-8 border-l-4 border-[#00FF66]">
          <QuoteIcon />
          <p className="text-base sm:text-lg text-[#111] italic mb-4 relative z-10">
            &ldquo;We&apos;ve seen cases where pages moved from &apos;poor&apos;
            to &apos;good&apos; Core Web Vitals and saw a 15% increase in
            conversions.&rdquo;
          </p>
          <footer className="text-sm text-[#666]">
            <cite className="not-italic">
              &mdash; Google Web.dev documentation
            </cite>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

function QuoteIcon() {
  return (
    <svg
      className="absolute top-4 right-4 sm:top-6 sm:right-6 w-8 h-8 sm:w-12 sm:h-12 text-[#00FF66]/20"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  );
}
