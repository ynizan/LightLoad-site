export default function ComparisonTable() {
  const data = [
    {
      builder: "Base44",
      lcp: "20.0s",
      score: 29,
      impact: "Severe penalty",
      status: "danger",
    },
    {
      builder: "Lovable",
      lcp: "~15s",
      score: 35,
      impact: "Severe penalty",
      status: "danger",
    },
    {
      builder: "Bolt.new",
      lcp: "~12s",
      score: 40,
      impact: "Ranking penalty",
      status: "danger",
    },
    {
      builder: "Wix",
      lcp: "9.8s",
      score: 67,
      impact: "Moderate penalty",
      status: "warning",
    },
    {
      builder: "After Migration",
      lcp: "2.6s",
      score: 94,
      impact: "Ranking boost",
      status: "success",
      highlight: true,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "danger":
        return "text-[#DC2626]";
      case "warning":
        return "text-[#F59E0B]";
      case "success":
        return "text-[#00FF66]";
      default:
        return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "danger":
        return (
          <span className="inline-block w-2 h-2 rounded-full bg-[#DC2626] mr-2" aria-hidden="true" />
        );
      case "warning":
        return (
          <span className="inline-block w-2 h-2 rounded-full bg-[#F59E0B] mr-2" aria-hidden="true" />
        );
      case "success":
        return (
          <span className="inline-block w-2 h-2 rounded-full bg-[#00FF66] mr-2" aria-hidden="true" />
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-[#111] mb-3 sm:mb-4">
          The numbers don&apos;t lie
        </h2>
        <p className="text-center text-[#666] mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base">
          Real performance data from popular AI website builders. See how they
          compare to an optimized static site.
        </p>

        {/* Mobile card view */}
        <div className="sm:hidden space-y-4">
          {data.map((row, index) => (
            <div
              key={row.builder}
              className={`rounded-lg border p-4 ${
                row.highlight
                  ? "border-[#00FF66] bg-[#00FF66]/5"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <span
                  className={`font-semibold ${
                    row.highlight ? "text-[#00FF66]" : "text-[#111]"
                  }`}
                >
                  {row.builder}
                </span>
                <div className={`flex items-center ${getStatusColor(row.status)}`}>
                  {getStatusIcon(row.status)}
                  <span className="text-sm">{row.impact}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-[#666]">Mobile LCP</span>
                  <p
                    className={`font-bold tabular-nums ${getStatusColor(
                      row.status
                    )}`}
                  >
                    {row.lcp}
                  </p>
                </div>
                <div>
                  <span className="text-[#666]">PageSpeed</span>
                  <p
                    className={`font-bold tabular-nums ${getStatusColor(
                      row.status
                    )}`}
                  >
                    {row.score}/100
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table view */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-4 px-4 text-sm font-semibold text-[#666] uppercase tracking-wider">
                  Builder
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-[#666] uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    Mobile LCP
                    <Tooltip text="Largest Contentful Paint - time until main content appears" />
                  </span>
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-[#666] uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    PageSpeed Score
                    <Tooltip text="Google PageSpeed Insights score out of 100" />
                  </span>
                </th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-[#666] uppercase tracking-wider">
                  SEO Impact
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr
                  key={row.builder}
                  className={`border-b border-gray-100 transition-colors ${
                    row.highlight
                      ? "bg-[#00FF66]/10 hover:bg-[#00FF66]/15"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <td
                    className={`py-4 px-4 font-semibold ${
                      row.highlight ? "text-[#00FF66]" : "text-[#111]"
                    }`}
                  >
                    {row.builder}
                  </td>
                  <td
                    className={`py-4 px-4 font-bold tabular-nums ${getStatusColor(
                      row.status
                    )}`}
                  >
                    {row.lcp}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            row.status === "success"
                              ? "bg-[#00FF66]"
                              : row.status === "warning"
                              ? "bg-[#F59E0B]"
                              : "bg-[#DC2626]"
                          }`}
                          style={{ width: `${row.score}%` }}
                        />
                      </div>
                      <span
                        className={`font-bold tabular-nums ${getStatusColor(
                          row.status
                        )}`}
                      >
                        {row.score}
                      </span>
                    </div>
                  </td>
                  <td className={`py-4 px-4 ${getStatusColor(row.status)}`}>
                    <span className="flex items-center">
                      {getStatusIcon(row.status)}
                      {row.impact}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-[#666] text-center mt-6">
          Data tested November 2024. Individual results may vary.
        </p>

        <p className="text-center text-[#666] mt-6 sm:mt-8 text-sm sm:text-base">
          <strong className="text-[#111]">Google confirms:</strong> Core Web
          Vitals are a ranking factor. Every second costs you visitors and
          revenue.
        </p>
      </div>
    </section>
  );
}

function Tooltip({ text }: { text: string }) {
  return (
    <span className="relative group cursor-help">
      <span className="inline-flex items-center justify-center w-4 h-4 text-xs rounded-full bg-gray-200 text-gray-600">
        ?
      </span>
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 text-xs text-white bg-[#111] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
        {text}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#111]" />
      </span>
    </span>
  );
}
