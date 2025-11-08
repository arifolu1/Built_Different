"use client";
import Link from "next/link";

export default function EducationReferences() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-16 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-700">Education & Youth References</h1>
          <Link href="/education" className="text-teal-700 hover:text-teal-900 font-semibold">
            &larr; Back
          </Link>
        </div>

        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><a href="https://www.bgcgh.org/" target="_blank" className="text-teal-700 hover:underline">Boys & Girls Clubs of Greater Houston</a></li>
          <li><a href="https://epconservancy.org/" target="_blank" className="text-teal-700 hover:underline">Emancipation Park Conservancy</a></li>
          <li><a href="https://tsu.edu/student-services/departments/trio/index.php" target="_blank" className="text-teal-700 hover:underline">TSU TRIO Program</a></li>
          <li><a href="https://academy.aa.com/landing/index.html" target="_blank" className="text-teal-700 hover:underline">American Airlines Cadet Academy</a></li>
          <li><a href="https://about.fidelity.com/invest-in-my-education" target="_blank" className="text-teal-700 hover:underline">Fidelity Invest in Education</a></li>
        </ul>
      </div>
    </main>
  );
}
