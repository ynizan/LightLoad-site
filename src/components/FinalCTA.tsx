"use client";

import { useState } from "react";

export default function FinalCTA() {
  const [url, setUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsSubmitting(true);
    // Simulate API call - replace with actual endpoint
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#111]">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
          Stop losing visitors to slow load times
        </h2>
        <p className="text-gray-400 mb-8 sm:mb-10 text-base sm:text-lg">
          Join <span className="text-[#00FF66] font-bold">500+</span> site
          owners who&apos;ve already made the switch.
        </p>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-lg mx-auto">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://yoursite.com"
                required
                className="flex-1 px-4 sm:px-5 py-3 sm:py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-[#00FF66] focus:ring-2 focus:ring-[#00FF66]/20 outline-none transition-all text-sm sm:text-base"
                aria-label="Your website URL"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-[#00FF66] text-[#111] font-bold rounded-lg hover:bg-[#00DD55] transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm sm:text-base"
              >
                {isSubmitting ? "Analyzing..." : "Get Free Speed Audit"}
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 text-xs sm:text-sm text-gray-400">
              <span className="flex items-center gap-1.5 sm:gap-2">
                <CheckIcon /> No credit card required
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <CheckIcon /> Results in 30 seconds
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <CheckIcon /> Free detailed report
              </span>
            </div>
          </form>
        ) : (
          <div className="bg-[#00FF66]/10 border border-[#00FF66] rounded-lg p-6 sm:p-8 max-w-lg mx-auto">
            <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 rounded-full bg-[#00FF66] flex items-center justify-center">
              <CheckIconLarge />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              Audit in progress!
            </h3>
            <p className="text-gray-400 text-sm sm:text-base">
              We&apos;re analyzing your site now. Check your email for the full
              speed report.
            </p>
          </div>
        )}

        {/* Social proof */}
        <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-white/10">
          <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
            Trusted by developers at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 opacity-50">
            {["Startups", "Agencies", "Freelancers", "SMBs"].map((item) => (
              <span key={item} className="text-white font-medium text-sm sm:text-base">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-[#00FF66]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function CheckIconLarge() {
  return (
    <svg
      className="w-6 h-6 sm:w-8 sm:h-8 text-[#111]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
