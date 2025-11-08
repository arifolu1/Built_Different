"use client";
import Link from "next/link";

export default function FoodReferences() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 md:p-16 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-700">Food & Essentials References</h1>
          <Link href="/food" className="text-teal-700 hover:text-teal-900 font-semibold">
            &larr; Back
          </Link>
        </div>

        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li><a href="https://www.houstonfoodbank.org/" target="_blank" className="text-teal-700 hover:underline">Houston Food Bank</a></li>
          <li><a href="https://www.targethunger.org/programs/food-programs" target="_blank" className="text-teal-700 hover:underline">Target Hunger Food Programs</a></li>
          <li><a href="https://mhihouston.org/what-we-do/meals/" target="_blank" className="text-teal-700 hover:underline">Magnificat Meals Houston</a></li>
          <li><a href="https://www.pepsico.com/newsroom/stories/2025/food-for-goods-summer-assignment-help-deliver-one-million-meals-before-the-school-year-started" target="_blank" className="text-teal-700 hover:underline">PepsiCo & Houston Food Relief Initiative</a></li>
          <li><a href="https://www.lotshouston.org/social-services.html" target="_blank" className="text-teal-700 hover:underline">LOTS Houston – Hygiene and Meals</a></li>
          <li><a href="https://hawc.org/" target="_blank" className="text-teal-700 hover:underline">HAWC – Hygiene and Domestic Aid Drives</a></li>
        </ul>
      </div>
    </main>
  );
}
