"use client";

import Link from "next/link";

export default function JobsReferences() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-16 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-700">
            Jobs & Opportunities References
          </h1>
          <Link href="/jobs" className="text-teal-700 hover:text-teal-900 font-semibold">
            &larr; Back
          </Link>
        </div>

        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>
            <a href="https://www.mamhouston.org/financialed" target="_blank" className="text-teal-700 hover:underline">
              MAM Houston – Financial Education
            </a>
          </li>
          <li>
            <a href="https://www.fidelity.com/what-we-offer/planning" target="_blank" className="text-teal-700 hover:underline">
              Fidelity Career Planning
            </a>
          </li>
          <li>
            <a href="https://www.nationwide.com/personal/investing/retirement-plans/financial-literacy/" target="_blank" className="text-teal-700 hover:underline">
              Nationwide Financial Literacy
            </a>
          </li>
          <li>
            <a href="https://www.mcdonalds.com/us/en-us/community.html" target="_blank" className="text-teal-700 hover:underline">
              McDonald’s Community Programs
            </a>
          </li>
        </ul>
      </div>
    </main>
  );
}
