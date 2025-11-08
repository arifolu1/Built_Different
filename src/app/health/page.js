"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Map, Marker, Overlay } from "pigeon-maps";
import "../globals.css";

const placeholderHealthData = {
  "77002": [
    {
      id: 1,
      name: "Legacy Community Health – Montrose",
      description: "Primary care, behavioral health, and dental services.",
      address: "1415 California St, Houston, TX 77006",
      phone: "832-548-5000",
      website: "https://www.legacycommunityhealth.org/",
      lat: 29.7438,
      lng: -95.3956,
    },
    {
      id: 2,
      name: "Houston Health Department",
      description: "Immunizations, family planning, and public health programs.",
      address: "8000 N Stadium Dr, Houston, TX 77054",
      phone: "832-393-5169",
      website: "https://www.houstonhealth.org/",
      lat: 29.6857,
      lng: -95.4113,
    },
    {
      id: 3,
      name: "HOPE Clinic",
      description: "Low-cost community health center offering multilingual care.",
      address: "7001 Corporate Dr, Houston, TX 77036",
      phone: "713-773-0803",
      website: "https://hopechc.org/",
      lat: 29.7053,
      lng: -95.5554,
    },
    {
      id: 4,
      name: "Thomas Street Health Center",
      description: "HIV/AIDS specialty care and prevention services.",
      address: "2015 Thomas St, Houston, TX 77009",
      phone: "713-873-4000",
      website: "https://www.harrishealth.org/locations/thomas-street-health-center",
      lat: 29.7852,
      lng: -95.3621,
    },
    {
      id: 5,
      name: "Avenue 360 Health & Wellness",
      description: "Primary care, dental, and behavioral health programs.",
      address: "2150 W 18th St, Houston, TX 77008",
      phone: "713-426-0027",
      website: "https://www.avenue360.org/",
      lat: 29.8039,
      lng: -95.4249,
    },
    {
      id: 6,
      name: "El Centro de Corazón",
      description: "Affordable family medical care and counseling.",
      address: "7037 Capitol St, Houston, TX 77011",
      phone: "713-926-1841",
      website: "https://elcentrochc.org/",
      lat: 29.7292,
      lng: -95.3037,
    },
    {
      id: 7,
      name: "Healthcare for the Homeless – Houston",
      description: "Free medical, dental, and behavioral care for those in need.",
      address: "1934 Caroline St, Houston, TX 77002",
      phone: "713-286-6160",
      website: "https://www.homeless-healthcare.org/",
      lat: 29.7498,
      lng: -95.3702,
    },
    {
      id: 8,
      name: "UT Physicians Community Clinic",
      description: "Comprehensive healthcare for uninsured and low-income families.",
      address: "7000 Fannin St, Houston, TX 77030",
      phone: "832-325-7000",
      website: "https://www.utphysicians.com/",
      lat: 29.7108,
      lng: -95.4011,
    },
    {
      id: 9,
      name: "Ben Taub Hospital",
      description: "Major public hospital offering emergency and specialty services.",
      address: "1504 Taub Loop, Houston, TX 77030",
      phone: "713-873-2000",
      website: "https://www.harrishealth.org/locations/ben-taub-hospital",
      lat: 29.7089,
      lng: -95.4014,
    },
    {
      id: 10,
      name: "San José Clinic",
      description: "Faith-based low-cost clinic for uninsured patients.",
      address: "2615 Fannin St, Houston, TX 77002",
      phone: "713-228-9411",
      website: "https://www.sanjoseclinic.org/",
      lat: 29.7431,
      lng: -95.3763,
    },
  ],
};

function HealthMap({ locations }) {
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

export default function HealthPage() {
  const [zipcode, setZipcode] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const data = placeholderHealthData[zipcode.trim()] || [];
    setHasSearched(true);
    setResults(data);
  };

  return (
    <main className="flex flex-col items-center min-h-screen bg-gray-50 p-8 md:p-16">
      <div className="w-full max-w-5xl">
        <Link href="/" className="text-teal-700 hover:text-teal-900 font-semibold mb-6 block">&larr; Back to Dashboard</Link>

        <section className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200 mb-12 relative">
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-full">
              <img src="/health.png" alt="Healthcare support" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center relative">
              <div className="absolute top-6 right-6">
                <Link href="/references/health" className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-sm">References</Link>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-teal-700 mb-3">Health & Wellness</h1>
              <p className="text-gray-700 mb-4">
                Find affordable clinics, dental centers, and health programs near you. Access essential care including family medicine, mental health, and preventive services.
              </p>
              <p className="text-gray-600 italic">Enter your ZIP code below to locate healthcare options nearby.</p>
            </div>
          </div>
        </section>

        {/* Search Form with black text */}
        <form onSubmit={handleSearch} className="bg-white p-6 rounded-lg shadow-md mb-12 border border-gray-200">
          <label htmlFor="zipcode" className="block text-sm font-medium text-gray-700 mb-1">Enter your Houston ZIP code</label>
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
            <button type="submit" className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">Search</button>
          </div>
        </form>

        <HealthMap locations={results} />

        {hasSearched && results.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Healthcare Resources near "{zipcode}"</h2>
            <div className="space-y-4">
              {results.map((r) => (
                <div key={r.id} className="bg-white p-4 rounded-lg shadow border-l-4 border-teal-600">
                  <h3 className="font-semibold text-lg">
                    <a href={r.website} target="_blank" rel="noopener noreferrer" className="text-teal-700 hover:underline">{r.name}</a>
                  </h3>
                  <p className="text-gray-600">{r.description}</p>
                  <p className="text-sm text-gray-500 mt-1">{r.address}</p>
                  <p className="text-sm text-gray-500">Phone: {r.phone}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {hasSearched && results.length === 0 && <p className="text-gray-500 text-center mt-4">No health resources found for "{zipcode}".</p>}
      </div>
    </main>
  );
}
