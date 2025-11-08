"use client";

import React, { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Map, Marker, Overlay } from "pigeon-maps";

// --- Houston Placeholder Data ---
const placeholderResources = {
  "77002": [
    {
      id: 1,
      category: "Housing Assistance",
      name: "New Hope Housing at Harrisburg",
      description: "Affordable housing with case management and support.",
      address: "3315 Harrisburg Blvd, Houston, TX 77003",
      phone: "713-222-0290",
      lat: 29.7446,
      lng: -95.3436,
    },
    {
      id: 2,
      category: "Food Assistance",
      name: "Houston Food Bank",
      description:
        "Groceries, meals, and food programs for low-income families.",
      address: "535 Portwall St, Houston, TX 77029",
      phone: "832-369-9390",
      lat: 29.7703,
      lng: -95.2536,
    },
    {
      id: 3,
      category: "Energy & Utilities",
      name: "BakerRipley Utility Assistance Program",
      description: "Help with electricity, gas, and water bills.",
      address: "4410 Navigation Blvd, Houston, TX 77011",
      phone: "713-273-3700",
      lat: 29.7484,
      lng: -95.3342,
    },
    {
      id: 4,
      category: "Healthcare Support",
      name: "Legacy Community Health — Montrose",
      description:
        "Primary care, mental health, and dental services for Houston residents.",
      address: "1415 California St, Houston, TX 77006",
      phone: "832-548-5000",
      lat: 29.7438,
      lng: -95.3956,
    },
    {
      id: 5,
      category: "Education & Training",
      name: "Houston Public Library — Central Branch",
      description:
        "Free computer access, GED prep, literacy programs, and tutoring resources.",
      address: "500 McKinney St, Houston, TX 77002",
      phone: "832-393-1313",
      lat: 29.7609,
      lng: -95.3695,
    },
    {
      id: 6,
      category: "Transportation Aid",
      name: "METRO RideStore Downtown",
      description:
        "Discounted bus passes and disability travel services for local commuters.",
      address: "1900 Main St, Houston, TX 77002",
      phone: "713-635-4000",
      lat: 29.7535,
      lng: -95.3642,
    },
    {
      id: 13,
      category: "Jobs & Opportunities",
      name: "Goodwill Houston Career Center",
      description:
        "Employment assistance, job training, and resume workshops for job seekers.",
      address: "2017 W Dallas St, Houston, TX 77019",
      phone: "713-699-6352",
      lat: 29.7562,
      lng: -95.3812,
    },
    {
      id: 14,
      category: "Community & Safety",
      name: "Neighborhood Watch Alliance",
      description:
        "Community safety programs, volunteer patrols, and neighborhood improvement initiatives.",
      address: "600 Jefferson St, Houston, TX 77002",
      phone: "713-555-0199",
      lat: 29.7592,
      lng: -95.365,
    },
  ],

  "77021": [
    {
      id: 7,
      category: "Housing Assistance",
      name: "Star of Hope Family Shelter",
      description: "Emergency housing and transitional support for families.",
      address: "2575 Reed Rd, Houston, TX 77051",
      phone: "713-222-2220",
      lat: 29.6378,
      lng: -95.3774,
    },
    {
      id: 8,
      category: "Food Assistance",
      name: "The Beacon",
      description: "Hot meals, showers, and laundry for those in need.",
      address: "1212 Prairie St, Houston, TX 77002",
      phone: "713-220-9737",
      lat: 29.7579,
      lng: -95.3614,
    },
    {
      id: 9,
      category: "Energy & Utilities",
      name: "Christian Community Service Center",
      description:
        "Rent, utility, and medical bill aid programs supporting local families.",
      address: "3434 Branard St, Houston, TX 77027",
      phone: "713-871-9741",
      lat: 29.7371,
      lng: -95.4232,
    },
    {
      id: 10,
      category: "Healthcare Support",
      name: "Harris Health Martin Luther King Jr. Clinic",
      description:
        "Affordable community clinic offering family medicine and preventive care.",
      address: "3550 Swingle Rd, Houston, TX 77047",
      phone: "713-873-7000",
      lat: 29.6361,
      lng: -95.3678,
    },
    {
      id: 11,
      category: "Education & Training",
      name: "Houston Community College — Central",
      description:
        "Workforce programs, continuing education, and skill development courses.",
      address: "1300 Holman St, Houston, TX 77004",
      phone: "713-718-2000",
      lat: 29.7297,
      lng: -95.3786,
    },
    {
      id: 12,
      category: "Transportation Aid",
      name: "METROLift Paratransit Office",
      description:
        "Accessible transit services for elderly and disabled residents of Houston.",
      address: "1900 Main St, Houston, TX 77002",
      phone: "713-225-0119",
      lat: 29.7535,
      lng: -95.3642,
    },
    {
      id: 15,
      category: "Jobs & Opportunities",
      name: "Workforce Solutions — Reed Center",
      description:
        "Career coaching, training, and job placement support for Houston workers.",
      address: "4450 Harrisburg Blvd, Houston, TX 77011",
      phone: "713-928-5000",
      lat: 29.7402,
      lng: -95.3231,
    },
    {
      id: 16,
      category: "Community & Safety",
      name: "Houston Community Police Partnership",
      description:
        "Local programs promoting public safety, emergency awareness, and youth engagement.",
      address: "1200 Travis St, Houston, TX 77002",
      phone: "713-308-1600",
      lat: 29.7556,
      lng: -95.3657,
    },
  ],
};

// --- Map Component ---
function PigeonMap({ results }) {
  const [center, setCenter] = useState([29.7604, -95.3698]);
  const [zoom, setZoom] = useState(4);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (results && results.length > 0) {
      setCenter([results[0].lat, results[0].lng]);
      setZoom(13);
    }
  }, [results]);

  if (!results || results.length === 0) return null;

  return (
    <div className="mt-8 mb-12 rounded-lg overflow-hidden shadow-lg border border-stone-200">
      <Map height={400} center={center} zoom={zoom}>
        {results.map((r) => (
          <Marker
            key={r.id}
            width={40}
            anchor={[r.lat, r.lng]}
            color="#0d9488"
            onClick={() => setSelected(r)}
          />
        ))}
        {selected && (
          <Overlay anchor={[selected.lat, selected.lng]} offset={[120, 70]}>
            <div
              className="bg-white p-3 rounded-lg shadow-xl border"
              style={{ minWidth: "200px" }}
            >
              <h4 className="font-bold text-md text-stone-800">
                {selected.name}
              </h4>
              <p className="text-sm text-stone-600">{selected.address}</p>
              <p className="text-sm text-stone-500">{selected.phone}</p>
              <button
                onClick={() => setSelected(null)}
                className="text-xs font-bold text-red-600 mt-1"
              >
                Close
              </button>
            </div>
          </Overlay>
        )}
      </Map>
    </div>
  );
}

// --- Inner Results Component (uses useSearchParams) ---
function ResultsContent() {
  const searchParams = useSearchParams();
  const keyword = searchParams.get("keyword")?.trim().toLowerCase() || "";
  const zip = searchParams.get("zip") || "";
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!zip) return;

    const all = placeholderResources[zip] || [];

    // ✅ Synonym mapping
    const keywordMap = {
      job: ["job", "jobs", "employment", "work", "career", "hire"],
      food: ["food", "meal", "grocery", "groceries", "pantry", "nutrition"],
      health: ["health", "clinic", "doctor", "wellness", "medical"],
      safety: ["safety", "security", "community", "police", "emergency"],
      education: ["education", "school", "learning", "training", "tutoring"],
      housing: ["housing", "home", "shelter", "rent", "apartment"],
    };

    let searchTerms = [keyword];
    for (const [, values] of Object.entries(keywordMap)) {
      if (values.includes(keyword)) {
        searchTerms = values;
        break;
      }
    }

    const filtered = all.filter((r) => {
      const searchable = `${r.name} ${r.description} ${r.category}`.toLowerCase();
      return searchTerms.some((term) => searchable.includes(term));
    });

    setResults(filtered);
  }, [keyword, zip]);

  return (
    <main className="min-h-screen bg-stone-50 text-stone-800 px-6 md:px-12 py-10">
      <Link href="/" className="text-teal-600 hover:text-teal-700 font-semibold">
        ← Back to Home
      </Link>

      <h1 className="text-3xl font-extrabold text-teal-700 mt-4">
        Results for “{keyword || zip}”
      </h1>
      <p className="text-stone-600 mb-8">
        Showing community resources across all categories.
      </p>

      <PigeonMap results={results} />

      {results.length === 0 ? (
        <p className="text-center text-stone-500 mt-6">
          No results found for “{keyword}” near {zip}.
        </p>
      ) : (
        <div className="space-y-4 max-w-3xl mx-auto">
          {results.map((r) => (
            <div
              key={r.id}
              className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-teal-600 hover:shadow-md transition"
            >
              <h3 className="text-lg font-bold text-teal-700">{r.name}</h3>
              <p className="text-sm text-stone-600">{r.address}</p>
              <p className="text-sm text-stone-500">Phone: {r.phone}</p>
              <p className="text-sm text-stone-500 mt-1 italic">{r.category}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

// --- Page Component wrapped in Suspense ---
export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-stone-50 text-stone-800 px-6 md:px-12 py-10">
          <p>Loading results...</p>
        </main>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
