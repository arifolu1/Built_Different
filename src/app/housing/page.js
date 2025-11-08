"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Map, Marker, Overlay } from "pigeon-maps";
import "../globals.css";

const placeholderHousingData = {
  "77002": [
    {
      id: 1,
      name: "New Hope Housing at Harrisburg",
      category: "Housing Assistance",
      description: "Affordable housing with supportive case management.",
      address: "3315 Harrisburg Blvd, Houston, TX 77003",
      phone: "713-222-0290",
      website: "https://newhopehousing.com/",
      lat: 29.7446,
      lng: -95.3436,
    },
    {
      id: 2,
      name: "Magnificat Houses",
      category: "Shelter",
      description: "Transitional and permanent housing for individuals in need.",
      address: "1301 Congress St, Houston, TX 77002",
      phone: "713-224-1373",
      website: "https://mhihouston.org/",
      lat: 29.7603,
      lng: -95.3612,
    },
    {
      id: 3,
      name: "SEARCH Homeless Services",
      category: "Shelter",
      description: "Helps people move from the streets into safe, stable housing.",
      address: "2015 Congress Ave, Houston, TX 77002",
      phone: "713-739-7752",
      website: "https://www.searchhomeless.org/",
      lat: 29.7572,
      lng: -95.3585,
    },
    {
      id: 4,
      name: "Star of Hope Transitional Living Center",
      category: "Shelter",
      description: "Long-term supportive housing for families.",
      address: "6801 Ardmore St, Houston, TX 77054",
      phone: "713-748-0700",
      website: "https://www.sohmission.org/",
      lat: 29.6804,
      lng: -95.3805,
    },
    {
      id: 5,
      name: "Houston Housing Authority",
      category: "Public Housing",
      description: "Affordable housing options and vouchers.",
      address: "2640 Fountain View Dr, Houston, TX 77057",
      phone: "713-260-0500",
      website: "https://housingforhouston.com/",
      lat: 29.7407,
      lng: -95.4858,
    },
    {
      id: 6,
      name: "The Women’s Home",
      category: "Housing",
      description: "Affordable housing for women rebuilding independence.",
      address: "607 Westheimer Rd, Houston, TX 77006",
      phone: "713-528-2121",
      website: "https://www.thewomenshome.org/",
      lat: 29.7448,
      lng: -95.3902,
    },
    {
      id: 7,
      name: "Covenant House Texas",
      category: "Youth Shelter",
      description: "Safe haven for youth and young adults.",
      address: "1111 Lovett Blvd, Houston, TX 77006",
      phone: "713-523-2231",
      website: "https://www.covenanthousetx.org/",
      lat: 29.7458,
      lng: -95.3913,
    },
    {
      id: 8,
      name: "New Hope Housing at Brays Crossing",
      category: "Affordable Housing",
      description: "Housing with integrated support services.",
      address: "6311 Gulf Fwy, Houston, TX 77023",
      phone: "713-777-6311",
      website: "https://newhopehousing.com/portfolio-item/brays-crossing/",
      lat: 29.7241,
      lng: -95.3084,
    },
    {
      id: 9,
      name: "Star of Hope Family Shelter",
      category: "Emergency Shelter",
      description: "Emergency housing for homeless families.",
      address: "2575 Reed Rd, Houston, TX 77051",
      phone: "713-222-2220",
      website: "https://www.sohmission.org/",
      lat: 29.6378,
      lng: -95.3774,
    },
    {
      id: 10,
      name: "Catholic Charities Housing Assistance",
      category: "Housing Support",
      description: "Help with rent, mortgage, and utilities.",
      address: "2900 Louisiana St, Houston, TX 77006",
      phone: "713-526-4611",
      website: "https://catholiccharities.org/",
      lat: 29.7441,
      lng: -95.3787,
    },
  ],
};

function HousingMap({ locations }) {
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
              <h4 className="font-bold text-md text-gray-900">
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

export default function HousingPage() {
  const [zipcode, setZipcode] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setHasSearched(true);
    const zip = zipcode.trim();
    const data = placeholderHousingData[zip] || [];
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
              <img src="/HousingIcon.png" alt="Affordable housing" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center relative">
              {/* References Button */}
              <div className="absolute top-6 right-6">
                <Link
                  href="/references/housing"
                  className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-sm"
                >
                  References
                </Link>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-teal-700 mb-3">Housing Assistance</h1>
              <p className="text-gray-700 mb-4">
                Access shelters, affordable apartments, and housing support programs across Houston.
              </p>
              <p className="text-gray-600 italic">Enter your ZIP code below to find nearby housing help.</p>
            </div>
          </div>
        </section>

        {/* ZIP Search */}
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
              style={{ WebkitTextFillColor: '#000000' }}
            />
            <button type="submit" className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">
              Search
            </button>
          </div>
        </form>

        {/* Map + Results */}
        <HousingMap locations={results} />

        {hasSearched && results.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Housing Resources near "{zipcode}"
            </h2>
            <div className="space-y-4">
              {results.map((r) => (
                <div key={r.id} className="bg-white p-4 rounded-lg shadow border-l-4 border-teal-600">
                  <h3 className="font-semibold text-lg text-teal-700">
                    <a href={r.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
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
            No housing resources found for "{zipcode}".
          </p>
        )}
      </div>
    </main>
  );
}
