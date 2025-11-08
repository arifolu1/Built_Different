"use client";

import React from "react";
import Link from "next/link";

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-800 px-6 md:px-12 py-10">
      {/* Header */}
      <header className="text-center mb-12 border-b border-stone-200 pb-8">
        <Link
          href="/"
          className="text-teal-700 font-semibold mb-6 inline-block hover:underline"
        >
          ← Back to Home
        </Link>
        <h1 className="text-5xl font-extrabold text-teal-700 mb-3 tracking-tight">
          Community Resources
        </h1>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
          Explore a full list of trusted community partners and support
          organizations available across all categories.
        </p>
      </header>

      {/* Resources */}
      <section className="max-w-5xl mx-auto space-y-10">
        {/* --- HOUSING --- */}
        <div>
          <h2 className="text-3xl font-bold text-teal-700 mb-4">
            🏠 Housing, Infrastructure, & Energy
          </h2>
          <ul className="space-y-3">
            <li className="bg-white shadow rounded-lg p-4 border-l-4 border-teal-600">
              <a
                href="https://www.google.com/maps?q=3315+Harrisburg+Blvd,+Houston,+TX+77003"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-teal-700 hover:underline"
              >
                New Hope Housing at Harrisburg
              </a>
              <p className="text-stone-600">
                3315 Harrisburg Blvd, Houston, TX 77003 — 📞 713-222-0290
              </p>
            </li>
            <li className="bg-white shadow rounded-lg p-4 border-l-4 border-teal-600">
              <a
                href="https://www.google.com/maps?q=4410+Navigation+Blvd,+Houston,+TX+77011"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-teal-700 hover:underline"
              >
                BakerRipley Utility Assistance Program
              </a>
              <p className="text-stone-600">
                4410 Navigation Blvd, Houston, TX 77011 — 📞 713-273-3700
              </p>
            </li>
            <li className="bg-white shadow rounded-lg p-4 border-l-4 border-teal-600">
              <a
                href="https://www.google.com/maps?q=2575+Reed+Rd,+Houston,+TX+77051"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-teal-700 hover:underline"
              >
                Star of Hope Family Shelter
              </a>
              <p className="text-stone-600">
                2575 Reed Rd, Houston, TX 77051 — 📞 713-222-2220
              </p>
            </li>
          </ul>
        </div>

        {/* --- FOOD --- */}
        <div>
          <h2 className="text-3xl font-bold text-teal-700 mb-4">
            🍎 Food and Essentials
          </h2>
          <ul className="space-y-3">
            {[
              {
                name: "Houston Food Bank",
                address: "535 Portwall St, Houston, TX 77029",
                phone: "832-369-9390",
                url: "https://www.google.com/maps?q=535+Portwall+St,+Houston,+TX+77029",
              },
              {
                name: "The Beacon",
                address: "1212 Prairie St, Houston, TX 77002",
                phone: "713-220-9737",
                url: "https://www.google.com/maps?q=1212+Prairie+St,+Houston,+TX+77002",
              },
              {
                name: "Loaves & Fishes Soup Kitchen",
                address: "2009 Congress St, Houston, TX 77002",
                phone: "713-224-1373",
                url: "https://www.google.com/maps?q=2009+Congress+St,+Houston,+TX+77002",
              },
              {
                name: "Emergency Aid Coalition",
                address: "5401 Fannin St, Houston, TX 77004",
                phone: "713-528-3663",
                url: "https://www.google.com/maps?q=5401+Fannin+St,+Houston,+TX+77004",
              },
              {
                name: "Society of St. Vincent de Paul – Houston",
                address: "2403 Holcombe Blvd, Houston, TX 77021",
                phone: "713-741-8234",
                url: "https://www.google.com/maps?q=2403+Holcombe+Blvd,+Houston,+TX+77021",
              },
              {
                name: "Turning Point Center",
                address: "1701 Jacquelyn St, Houston, TX 77055",
                phone: "713-957-0099",
                url: "https://www.google.com/maps?q=1701+Jacquelyn+St,+Houston,+TX+77055",
              },
              {
                name: "Target Hunger",
                address: "2814 Quitman St, Houston, TX 77026",
                phone: "713-226-4953",
                url: "https://www.google.com/maps?q=2814+Quitman+St,+Houston,+TX+77026",
              },
            ].map((item) => (
              <li
                key={item.name}
                className="bg-white shadow rounded-lg p-4 border-l-4 border-teal-600"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-teal-700 hover:underline"
                >
                  {item.name}
                </a>
                <p className="text-stone-600">
                  {item.address} — 📞 {item.phone}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* --- HEALTH --- */}
        <div>
          <h2 className="text-3xl font-bold text-teal-700 mb-4">
            ❤️ Health and Wellness
          </h2>
          <ul className="space-y-3">
            {[
              {
                name: "Legacy Community Health – Montrose",
                address: "1415 California St, Houston, TX 77006",
                phone: "832-548-5000",
                url: "https://www.google.com/maps?q=1415+California+St,+Houston,+TX+77006",
              },
              {
                name: "Harris Health Martin Luther King Jr. Clinic",
                address: "3550 Swingle Rd, Houston, TX 77047",
                phone: "713-873-7000",
                url: "https://www.google.com/maps?q=3550+Swingle+Rd,+Houston,+TX+77047",
              },
              {
                name: "Hope Clinic – Alief",
                address: "7001 Corporate Dr, Houston, TX 77036",
                phone: "713-773-0803",
                url: "https://www.google.com/maps?q=7001+Corporate+Dr,+Houston,+TX+77036",
              },
            ].map((item) => (
              <li
                key={item.name}
                className="bg-white shadow rounded-lg p-4 border-l-4 border-teal-600"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-teal-700 hover:underline"
                >
                  {item.name}
                </a>
                <p className="text-stone-600">
                  {item.address} — 📞 {item.phone}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* --- EDUCATION --- */}
        <div>
          <h2 className="text-3xl font-bold text-teal-700 mb-4">
            👩🏫 Education & Youth
          </h2>
          <ul className="space-y-3">
            {[
              {
                name: "Houston Public Library – Central Branch",
                address: "500 McKinney St, Houston, TX 77002",
                phone: "832-393-1313",
                url: "https://www.google.com/maps?q=500+McKinney+St,+Houston,+TX+77002",
              },
              {
                name: "Houston Community College – Central",
                address: "1300 Holman St, Houston, TX 77004",
                phone: "713-718-2000",
                url: "https://www.google.com/maps?q=1300+Holman+St,+Houston,+TX+77004",
              },
              {
                name: "Literacy Advance of Houston",
                address: "2424 Wilcrest Dr, Houston, TX 77042",
                phone: "713-266-8777",
                url: "https://www.google.com/maps?q=2424+Wilcrest+Dr,+Houston,+TX+77042",
              },
            ].map((item) => (
              <li
                key={item.name}
                className="bg-white shadow rounded-lg p-4 border-l-4 border-teal-600"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-teal-700 hover:underline"
                >
                  {item.name}
                </a>
                <p className="text-stone-600">
                  {item.address} — 📞 {item.phone}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* --- JOBS --- */}
        <div>
          <h2 className="text-3xl font-bold text-teal-700 mb-4">
            🧰 Jobs and Opportunities
          </h2>
          <ul className="space-y-3">
            {[
              {
                name: "Workforce Solutions – Houston",
                address: "3555 Timmons Ln, Houston, TX 77027",
                phone: "713-627-3200",
                url: "https://www.google.com/maps?q=3555+Timmons+Ln,+Houston,+TX+77027",
              },
              {
                name: "SERJobs for Progress",
                address: "1710 Telephone Rd, Houston, TX 77023",
                phone: "713-773-6000",
                url: "https://www.google.com/maps?q=1710+Telephone+Rd,+Houston,+TX+77023",
              },
              {
                name: "Career and Recovery Resources, Inc.",
                address: "2525 San Jacinto St, Houston, TX 77002",
                phone: "713-754-7000",
                url: "https://www.google.com/maps?q=2525+San+Jacinto+St,+Houston,+TX+77002",
              },
            ].map((item) => (
              <li
                key={item.name}
                className="bg-white shadow rounded-lg p-4 border-l-4 border-teal-600"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-teal-700 hover:underline"
                >
                  {item.name}
                </a>
                <p className="text-stone-600">
                  {item.address} — 📞 {item.phone}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* --- COMMUNITY --- */}
        <div>
          <h2 className="text-3xl font-bold text-teal-700 mb-4">
            🏘️ Community and Safety
          </h2>
          <ul className="space-y-3">
            {[
              {
                name: "Christian Community Service Center",
                address: "3434 Branard St, Houston, TX 77027",
                phone: "713-871-9741",
                url: "https://www.google.com/maps?q=3434+Branard+St,+Houston,+TX+77027",
              },
              {
                name: "METROLift Paratransit Office",
                address: "1900 Main St, Houston, TX 77002",
                phone: "713-225-0119",
                url: "https://www.google.com/maps?q=1900+Main+St,+Houston,+TX+77002",
              },
              {
                name: "METRO RideStore Downtown",
                address: "1900 Main St, Houston, TX 77002",
                phone: "713-635-4000",
                url: "https://www.google.com/maps?q=1900+Main+St,+Houston,+TX+77002",
              },
              {
                name: "Neighborhood Centers Inc. (BakerRipley)",
                address: "4450 Harrisburg Blvd, Houston, TX 77011",
                phone: "713-273-3700",
                url: "https://www.google.com/maps?q=4450+Harrisburg+Blvd,+Houston,+TX+77011",
              },
            ].map((item) => (
              <li
                key={item.name}
                className="bg-white shadow rounded-lg p-4 border-l-4 border-teal-600"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-teal-700 hover:underline"
                >
                  {item.name}
                </a>
                <p className="text-stone-600">
                  {item.address} — 📞 {item.phone}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
