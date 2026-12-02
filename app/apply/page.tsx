import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Apollo Cohort II Applications Closed - 0G Apollo Program",
  description:
    "Applications for Apollo Cohort II, the three-month AI accelerator from xBuilders and 0G, closed on November 15, 2026.",
  alternates: { canonical: "https://apollo.0g.ai/apply" },
};

export default function ApplyPage() {
  return (
    <main className="min-h-screen relative">
      {/* Top bar */}
      <header className="max-w-3xl mx-auto px-6 pt-6 flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="0G Apollo Program home">
          <Image
            src="/apollo.png"
            alt="0G Apollo Program"
            width={200}
            height={50}
            priority
            className="h-10 w-auto"
          />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-brand-purple-500 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to site
        </Link>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Apollo <span className="text-gradient">Cohort II</span> applications are closed
        </h1>
        <p className="text-gray-600 mb-8">
          Applications for Cohort II closed on November 15, 2026. Thank you to
          everyone who applied. To hear about future cohorts, email{" "}
          <a
            href="mailto:apollo@0g.ai"
            className="text-brand-purple-500 hover:text-brand-purple-400 font-medium transition-colors"
          >
            apollo@0g.ai
          </a>
          .
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-purple-500 to-brand-purple-400 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-brand-purple-500/25 transition-all"
        >
          Explore the program
        </Link>
      </div>
    </main>
  );
}
