"use client";
import Link from "next/link";

export default function CommunityReferences() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-16 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-700">Community & Safety References</h1>
          <Link href="/community" className="text-teal-700 hover:text-teal-900 font-semibold">
            &larr; Back
          </Link>
        </div>

        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><a href="https://crime-stoppers.org/" target="_blank" className="text-teal-700 hover:underline">Crime Stoppers Houston</a></li>
          <li><a href="https://citizen.com/" target="_blank" className="text-teal-700 hover:underline">Citizen Safety Alerts</a></li>
          <li><a href="https://hawc.org/" target="_blank" className="text-teal-700 hover:underline">Houston Area Women’s Center (HAWC) – Domestic Violence Hotline</a></li>
          <li><a href="https://www.houstontx.gov/police/fvu/services.htm" target="_blank" className="text-teal-700 hover:underline">Houston Police Department – Family Violence Unit</a></li>
          <li><a href="https://www.hhs.texas.gov/services/disaster-assistance" target="_blank" className="text-teal-700 hover:underline">Texas Disaster Assistance (HHS)</a></li>
          <li><a href="https://www.fema.gov/" target="_blank" className="text-teal-700 hover:underline">FEMA Disaster Relief Programs</a></li>
        </ul>
      </div>
    </main>
  );
}
