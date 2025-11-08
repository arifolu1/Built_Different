"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Map, Marker, Overlay } from "pigeon-maps";
import "../globals.css";

const placeholderJobsData = {
  "77002": [
    {
      id: 1,
      name: "Workforce Solutions – Downtown Houston",
      description: "Career services, job search, and resume workshops.",
      address: "1301 Fannin St #E101, Houston, TX 77002",
      phone: "713-654-1400",
      website: "https://www.wrksolutions.com/",
      lat: 29.7525,
      lng: -95.3657,
    },
    {
      id: 2,
      name: "Career and Recovery Resources, Inc.",
      description: "Job training, career counseling, and placement help.",
      address: "2525 San Jacinto St, Houston, TX 77002",
      phone: "713-754-7000",
      website: "https://www.careerandrecovery.org/",
      lat: 29.7467,
      lng: -95.373,
    },
    {
      id: 3,
      name: "SERJobs Workforce Center",
      description: "Vocational training, placement, and financial literacy programs.",
      address: "1710 Telephone Rd, Houston, TX 77023",
      phone: "713-773-6000",
      website: "https://serhouston.org/",
      lat: 29.7303,
      lng: -95.3347,
    },
    {
      id: 4,
      name: "BakerRipley Workforce Solutions",
      description: "English classes, resume help, and career coaching.",
      address: "6500 Rookin St, Houston, TX 77074",
      phone: "713-273-3700",
      website: "https://www.bakerripley.org/",
      lat: 29.7095,
      lng: -95.4981,
    },
    {
      id: 5,
      name: "Houston Area Urban League",
      description: "Employment assistance and small business development.",
      address: "1301 Texas Ave, Houston, TX 77002",
      phone: "713-393-8700",
      website: "https://www.haul.org/",
      lat: 29.7577,
      lng: -95.3622,
    },
    {
      id: 6,
      name: "Dress for Success Houston",
      description: "Interview prep and professional attire for women.",
      address: "3310 Eastside St, Houston, TX 77098",
      phone: "713-957-3779",
      website: "https://houston.dressforsuccess.org/",
      lat: 29.7349,
      lng: -95.4161,
    },
    {
      id: 7,
      name: "Goodwill Houston Career Center",
      description: "Job placement and skills certification programs.",
      address: "2017 W Dallas St, Houston, TX 77019",
      phone: "713-699-6352",
      website: "https://www.goodwillhouston.org/",
      lat: 29.7562,
      lng: -95.3812,
    },
    {
      id: 8,
      name: "Houston Community College – Career Services",
      description: "Internships and employment readiness workshops.",
      address: "3100 Main St, Houston, TX 77004",
      phone: "713-718-2000",
      website: "https://www.hccs.edu/support-services/career-planning/",
      lat: 29.7335,
      lng: -95.3779,
    },
    {
      id: 9,
      name: "United Way THRIVE Program",
      description: "Job coaching, financial education, and family stability services.",
      address: "50 Waugh Dr, Houston, TX 77007",
      phone: "713-685-2300",
      website: "https://www.unitedwayhouston.org/thrive/",
      lat: 29.7688,
      lng: -95.3957,
    },
    {
      id: 10,
      name: "WorkTexas Training Center",
      description: "Hands-on technical and trade job training.",
      address: "902 W 8th St, Houston, TX 77007",
      phone: "713-352-3379",
      website: "https://www.worktexas.org/",
      lat: 29.7782,
      lng: -95.411,
    },
  ],
};

function JobsMap({ locations }) {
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
    <div
      className="mb-12 rounded-lg overflow-hidden shadow-lg border border-gray-200"
      style={{ height: 400 }}
    >
      <Map height={400} center={center} zoom={12}>
        {locations.map((loc) => (
          <Marker
            key={loc.id}
            anchor={[loc.lat, loc.lng]}
            color="#0f766e"
            width={40}
            onClick={() => setSelected(loc)}
          />
        ))}
        {selected && (
          <Overlay anchor={[selected.lat, selected.lng]} offset={[120, 70]}>
            <div className="bg-white p-3 rounded-lg shadow-xl border border-teal-200">
              <h4 className="font-bold text-md text-gray-900">
                <a
                  href={selected.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-700 hover:underline"
                >
                  {selected.name}
                </a>
              </h4>
              <p className="text-sm text-gray-600">{selected.address}</p>
              <p className="text-sm text-gray-500">{selected.phone}</p>
              <button
                onClick={() => setSelected(null)}
                className="text-xs font-bold text-teal-700 mt-1"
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

export default function JobsPage() {
  const [zipcode, setZipcode] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const zip = zipcode.trim();
    setHasSearched(true);
    const data = placeholderJobsData[zip] || [];
    setResults(data);
  };

  return (
    <main className="flex flex-col items-center min-h-screen bg-gray-50 p-8 md:p-16">
      <div className="w-full max-w-5xl">
        <Link
          href="/"
          className="text-teal-700 hover:text-teal-900 font-semibold mb-6 block"
        >
          &larr; Back to Dashboard
        </Link>

        {/* Hero Section */}
        <section className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200 mb-12 relative">
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-full">
              <img
                src="/Finance.png"
                alt="Job opportunities"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center relative">
              {/* References Button */}
              <div className="absolute top-6 right-6">
                <Link
                  href="/references/jobs"
                  className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-sm"
                >
                  References
                </Link>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-teal-700 mb-3">
                Jobs & Opportunities
              </h1>
              <p className="text-gray-700 mb-4">
                Discover local job training programs, career centers, and hiring support services
                across Houston. Build the path to stable employment and financial growth.
              </p>
              <p className="text-gray-600 italic">
                Enter your ZIP code below to find job opportunities near you.
              </p>
            </div>
          </div>
        </section>

        {/* Search Form (updated font colors) */}
        <form
          onSubmit={handleSearch}
          className="bg-white p-6 rounded-lg shadow-md mb-12 border border-gray-200"
        >
          <label
            htmlFor="zipcode"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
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
            <button
              type="submit"
              className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Search
            </button>
          </div>
        </form>

        {/* Map and Results */}
        <JobsMap locations={results} />

        {hasSearched && results.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Job Resources near "{zipcode}"
            </h2>
            <div className="space-y-4">
              {results.map((r) => (
                <div
                  key={r.id}
                  className="bg-white p-4 rounded-lg shadow border-l-4 border-teal-600"
                >
                  <h3 className="font-semibold text-lg text-teal-700">
                    <a
                      href={r.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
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
            No job resources found for "{zipcode}".
          </p>
        )}
      </div>
    </main>
  );
}
