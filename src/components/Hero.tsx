"use client";

import { useState, useEffect } from "react";
import SpeedComparison from "./SpeedComparison";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    // Simulate API call - replace with actual endpoint
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <div className="max-w-6xl mx-auto w-full">
        {/* Main headline */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#111] mb-4 sm:mb-6 leading-tight">
            Your AI-built site loads in{" "}
            <span className="text-[#DC2626]">20 seconds</span>.
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            Ours loads in{" "}
            <span className="text-[#00FF66]">2.6</span>.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[#666] max-w-2xl mx-auto px-4">
            Migrate your slow AI-generated website to a lightning-fast static
            site. Same content, 7x faster. Better SEO, higher conversions.
          </p>
        </div>

        {/* Speed Comparison Visual */}
        <SpeedComparison />

        {/* Email Capture Form */}
        <div className="mt-8 sm:mt-12 max-w-md mx-auto px-4">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:border-[#00FF66] focus:ring-2 focus:ring-[#00FF66]/20 outline-none transition-all text-[#111] placeholder-gray-400"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-[#111] text-white font-semibold rounded-lg hover:bg-[#333] transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap pulse-accent"
                >
                  {isSubmitting ? "Sending..." : "Get Free Speed Audit"}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-[#666] text-center">
                Free speed audit. See exactly how much faster we can make your
                site.
              </p>
            </form>
          ) : (
            <div className="text-center py-4 px-6 bg-[#00FF66]/10 rounded-lg border border-[#00FF66]">
              <p className="text-[#111] font-semibold">
                You&apos;re on the list!
              </p>
              <p className="text-sm text-[#666]">
                We&apos;ll send your speed audit shortly.
              </p>
            </div>
          )}
        </div>

        {/* Trust Signals */}
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-[#666]">
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-bold text-[#111] tabular-nums">500+</span>
            <span>Sites migrated</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-gray-300" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-bold text-[#00FF66] tabular-nums">7.4x</span>
            <span>Average speed improvement</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-gray-300" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-bold text-[#111] tabular-nums">94</span>
            <span>Average PageSpeed score</span>
          </div>
        </div>

        {/* Platform logos */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-[#666]">
          <span>Migrate from:</span>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {["Bolt.new", "Lovable", "Base44", "Wix"].map((platform) => (
              <span
                key={platform}
                className="px-2 sm:px-3 py-1 bg-gray-100 rounded-full font-medium"
              >
                {platform}
              </span>
            ))}
          </div>
          <span className="text-[#00FF66] font-bold">
            <span aria-hidden="true">&rarr;</span> LightLoad
          </span>
        </div>
      </div>
    </section>
  );
}
