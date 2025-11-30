export default function StatsSection() {
  const stats = [
    {
      value: "-20%",
      description: "Conversion drop for every 1-second delay in mobile load time",
      source: "GOOGLE RESEARCH",
      color: "text-[#DC2626]",
    },
    {
      value: "-30%",
      description: "Organic clicks lost in one week when Core Web Vitals degraded",
      source: "LINK-ASSISTANT.COM",
      color: "text-[#DC2626]",
    },
    {
      value: "+300%",
      description: "ROI increase reported by businesses after optimizing site speed",
      source: "DELOITTE STUDY",
      color: "text-[#00FF66]",
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111] mb-3">
            Speed Isn&apos;t Optional—It&apos;s Revenue
          </h2>
          <p className="text-[#666] max-w-2xl mx-auto text-sm sm:text-base">
            Real data from real businesses. Slow sites lose traffic, rankings, and customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 sm:p-8 text-center border border-gray-100"
            >
              <p className={`text-4xl sm:text-5xl font-bold ${stat.color} mb-3`}>
                {stat.value}
              </p>
              <p className="text-[#111] text-sm sm:text-base mb-4">
                {stat.description}
              </p>
              <p className="text-xs text-[#999] uppercase tracking-wider font-medium">
                {stat.source}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
