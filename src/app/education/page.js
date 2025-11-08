"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Map, Marker, Overlay } from "pigeon-maps";
import "../globals.css";

const placeholderEducationData = {
  "77002": [
    {
      id: 1,
      name: "Houston Public Library – Central Branch",
      description: "Offers free literacy, GED prep, and computer training.",
      address: "500 McKinney St, Houston, TX 77002",
      phone: "832-393-1313",
      website: "https://houstonlibrary.org/",
      lat: 29.7609,
      lng: -95.3695,
    },
    {
      id: 2,
      name: "Houston Community College – Central Campus",
      description: "College courses, workforce training, and continuing education.",
      address: "1300 Holman St, Houston, TX 77004",
      phone: "713-718-2000",
      website: "https://www.hccs.edu/",
      lat: 29.7297,
      lng: -95.3786,
    },
    {
      id: 3,
      name: "Literacy Advance of Houston",
      description: "Adult English classes and reading support for all ages.",
      address: "2424 Wilcrest Dr #120, Houston, TX 77042",
      phone: "713-266-8777",
      website: "https://literacyadvance.org/",
      lat: 29.7391,
      lng: -95.5634,
    },
    {
      id: 4,
      name: "YMCA of Greater Houston – After School Programs",
      description: "Homework help, tutoring, and enrichment activities for youth.",
      address: "1000 Cavalcade St, Houston, TX 77009",
      phone: "713-659-5566",
      website: "https://ymcahouston.org/programs/youth-programs",
      lat: 29.8038,
      lng: -95.3753,
    },
    {
      id: 5,
      name: "Barbara Bush Literacy Foundation",
      description: "Free family literacy and community education resources.",
      address: "4380 Buffalo Speedway #300, Houston, TX 77098",
      phone: "346-212-2310",
      website: "https://www.bushhoustonliteracy.org/",
      lat: 29.7257,
      lng: -95.4271,
    },
    {
      id: 6,
      name: "Avance Houston",
      description: "Early childhood and parenting programs for families.",
      address: "4281 Dacoma St, Houston, TX 77092",
      phone: "713-812-0033",
      website: "https://avancehouston.org/",
      lat: 29.8144,
      lng: -95.4468,
    },
    {
      id: 7,
      name: "Project GRAD Houston",
      description: "College readiness and scholarship support for students.",
      address: "3000 Richmond Ave #355, Houston, TX 77098",
      phone: "713-926-9500",
      website: "https://www.projectgradhouston.org/",
      lat: 29.7352,
      lng: -95.4324,
    },
    {
      id: 8,
      name: "BakerRipley Education Programs",
      description: "GED prep, ESL classes, and workforce certifications.",
      address: "6500 Rookin St, Houston, TX 77074",
      phone: "713-273-3700",
      website: "https://www.bakerripley.org/",
      lat: 29.7095,
      lng: -95.4981,
    },
    {
      id: 9,
      name: "Children’s Museum Houston",
      description: "Interactive STEAM learning and educational programs for youth.",
      address: "1500 Binz St, Houston, TX 77004",
      phone: "713-522-1138",
      website: "https://www.cmhouston.org/",
      lat: 29.7253,
      lng: -95.3851,
    },
    {
      id: 10,
      name: "Cristo Rey Jesuit College Prep",
      description: "High school with work-study programs for underserved youth.",
      address: "6700 Mount Carmel St, Houston, TX 77087",
      phone: "281-501-1298",
      website: "https://cristoreyjesuit.org/",
      lat: 29.6705,
      lng: -95.2977,
    },
  ],
};

function EducationMap({ locations }) {
  const [center, setCenter] = useState([29.7604, -95.3698]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (locations.length) {
      const avgLat = locations.reduce((s, l) => s + l.lat, 0) / locations.length;
      const avgLng = locations.reduce((s, l) => s + l.lng, 0) / locations.length;
      setCenter([avgLat, avgLng]);
    }
  }, [locations]);

  if (!locations.length) return null;

  return (
    <div className="mb-12 rounded-lg overflow-hidden shadow-lg border border-gray-200" style={{ height: 400 }}>
      <Map height={400} center={center} zoom={12}>
        {locations.map((loc) => (
          <Marker key={loc.id} anchor={[loc.lat, loc.lng]} color="#0f766e" width={40} onClick={() => setSelected(loc)} />
        ))}
        {selected && (
          <Overlay anchor={[selected.lat, selected.lng]} offset={[120, 70]}>
            <div className="bg-white p-3 rounded-lg shadow-xl border border-teal-200">
              <h4 className="font-bold text-md">
                <a href={selected.website} target="_blank" rel="noopener noreferrer" className="text-teal-700 hover:underline">
                  {selected.name}
                </a>
              </h4>
              <p className="text-sm text-gray-600">{selected.address}</p>
              <p className="text-sm text-gray-500">{selected.phone}</p>
              <button onClick={() => setSelected(null)} className="text-xs font-bold text-teal-700 mt-1">Close</button>
            </div>
          </Overlay>
        )}
      </Map>
    </div>
  );
}

export default function EducationPage() {
  const [zipcode, setZipcode] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const data = placeholderEducationData[zipcode.trim()] || [];
    setHasSearched(true);
    setResults(data);
  };

  return (
    <main className="flex flex-col items-center min-h-screen bg-gray-50 p-8 md:p-16">
      <div className="w-full max-w-5xl">
        <Link href="/" className="text-teal-700 hover:text-teal-900 font-semibold mb-6 block">
          &larr; Back to Dashboard
        </Link>

        {/* Hero Section */}
        <section className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200 mb-12 relative">
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-full">
              <img src="/edu.png" alt="Education and youth" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center relative">
              <div className="absolute top-6 right-6">
                <Link href="/references/education" className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-sm">
                  References
                </Link>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-teal-700 mb-3">Education & Youth</h1>
              <p className="text-gray-700 mb-4">
                Find after-school programs, scholarships, tutoring, and community learning centers across Houston.
                We're connecting students of all ages to brighter opportunities.
              </p>
              <p className="text-gray-600 italic">
                Enter your ZIP code below to find nearby programs.
              </p>
            </div>
          </div>
        </section>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="bg-white p-6 rounded-lg shadow-md mb-12 border border-gray-200">
          <label htmlFor="zipcode" className="block text-sm font-medium text-gray-700 mb-1">
            Enter your Houston ZIP code
          </label>
          <div className="flex gap-2">
            <input
              id="zipcode"
              type="text"
              value={zipcode}
              onChange={(e) => setZipcode(e.target.value)}
              placeholder="e.g., 77002"
              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-teal-600 focus:ring-teal-600 sm:text-sm p-2 border text-black placeholder-gray-600"
              style={{ WebkitTextFillColor: "#000000" }}
            />
            <button type="submit" className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">
              Search
            </button>
          </div>
        </form>

        <EducationMap locations={results} />

        {hasSearched && results.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Education Resources near "{zipcode}"
            </h2>
            <div className="space-y-4">
              {results.map((r) => (
                <div key={r.id} className="bg-white p-4 rounded-lg shadow border-l-4 border-teal-600">
                  <h3 className="font-semibold text-lg">
                    <a href={r.website} target="_blank" rel="noopener noreferrer" className="text-teal-700 hover:underline">
                      {r.name}
                    </a>
                  </h3>
                  <p className="text-gray-600">{r.description}</p>
                  <p className="text-sm text-gray-500 mt-1">{r.address}</p>
                  <p className="text-sm text-gray-500">Phone: {r.phone}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {hasSearched && results.length === 0 && (
          <p className="text-gray-500 text-center mt-4">
            No educational resources found for "{zipcode}".
          </p>
        )}
      </div>
    </main>
  );
}
