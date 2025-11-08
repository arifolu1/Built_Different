"use client";

import Link from "next/link";

export default function ReferencesPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-16 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-700">Online References</h1>
          <Link href="/" className="text-teal-700 hover:text-teal-900 font-semibold">
            &larr; Back to Dashboard
          </Link>
        </div>

        <p className="text-gray-700 mb-6">
          Below is a list of online sources and organizations referenced for our project data and visual materials:
        </p>

        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>
            <a href="https://houstontx.gov/housing" target="_blank" className="text-teal-700 hover:underline">
              City of Houston Housing & Community Development
            </a>
          </li>
          <li>
            <a href="https://houstonfoodbank.org" target="_blank" className="text-teal-700 hover:underline">
              Houston Food Bank
            </a>
          </li>
          <li>
            <a href="https://bakerRipley.org" target="_blank" className="text-teal-700 hover:underline">
              BakerRipley Houston
            </a>
          </li>
          <li>
            <a href="https://www.unitedwayhouston.org/thrive" target="_blank" className="text-teal-700 hover:underline">
              United Way THRIVE Program
            </a>
          </li>
          <li>
            <a href="https://serhouston.org" target="_blank" className="text-teal-700 hover:underline">
              SERJobs Workforce Training Center
            </a>
          </li>
          <li>
            <a href="https://www.harrishealth.org" target="_blank" className="text-teal-700 hover:underline">
              Harris Health System
            </a>
          </li>
          <li>
            <a href="https://www.houstonpublicmedia.org" target="_blank" className="text-teal-700 hover:underline">
              Houston Public Media – Community Resources
            </a>
          </li>
        </ul>
      </div>
    </main>
  );
}
