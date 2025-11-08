"use client";
import Link from "next/link";

export default function HealthReferences() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-16 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-700">Health & Wellness References</h1>
          <Link href="/health" className="text-teal-700 hover:text-teal-900 font-semibold">
            &larr; Back
          </Link>
        </div>

        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><a href="https://www.namigreaterhouston.org/" target="_blank" className="text-teal-700 hover:underline">NAMI Greater Houston – Mental Health Support</a></li>
          <li><a href="https://gulfcoastcenter.org/" target="_blank" className="text-teal-700 hover:underline">Gulf Coast Center – Addiction & Crisis Services</a></li>
          <li><a href="https://ymcahouston.org/" target="_blank" className="text-teal-700 hover:underline">YMCA of Greater Houston – Fitness & Wellness</a></li>
          <li><a href="https://publichealth.harriscountytx.gov/Divisions-Offices/Divisions/Community-Health-Wellness-Division/Health-Services" target="_blank" className="text-teal-700 hover:underline">Harris County Public Health Services</a></li>
          <li><a href="https://www.hopechc.org/" target="_blank" className="text-teal-700 hover:underline">HOPE Clinic Houston – Community Health Care</a></li>
          <li><a href="https://www.sanjoseclinic.org/" target="_blank" className="text-teal-700 hover:underline">San José Clinic – Low Cost Medical & Dental</a></li>
          <li><a href="https://thegreatage.org/senior-playground/" target="_blank" className="text-teal-700 hover:underline">The Great Age Movement – Senior Wellness</a></li>
          <li><a href="https://publichealth.harriscountytx.gov/Divisions-Offices/Divisions/Community-Health-Wellness-Division/Maternal-Child-Health" target="_blank" className="text-teal-700 hover:underline">Maternal Health Programs – Harris County</a></li>
        </ul>
      </div>
    </main>
  );
}
