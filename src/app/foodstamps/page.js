"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Map, Marker, Overlay } from "pigeon-maps";
import "../globals.css";

const placeholderFoodData = {
  "77002": [
    {
      id: 1,
      name: "Houston Food Bank",
      address: "535 Portwall St, Houston, TX 77029",
      phone: "832-369-9390",
      website: "https://www.houstonfoodbank.org/",
      lat: 29.7703,
      lng: -95.2536,
    },
    {
      id: 2,
      name: "Loaves & Fishes Soup Kitchen",
      address: "2009 Congress St, Houston, TX 77002",
      phone: "713-224-1373",
      website: "https://magnificathousesinc.org/",
      lat: 29.7581,
      lng: -95.3537,
    },
    {
      id: 3,
      name: "The Beacon",
      address: "1212 Prairie St, Houston, TX 77002",
      phone: "713-220-9737",
      website: "https://www.beaconhomeless.org/",
      lat: 29.7579,
      lng: -95.3614,
    },
    {
      id: 4,
      name: "Christian Community Service Center",
      address: "3434 Branard St, Houston, TX 77027",
      phone: "713-871-9741",
      website: "https://ccschouston.org/",
      lat: 29.7371,
      lng: -95.4232,
    },
    {
      id: 5,
      name: "Society of St. Vincent de Paul – Houston",
      address: "2403 Holcombe Blvd, Houston, TX 77021",
      phone: "713-741-8234",
      website: "https://svdphouston.org/",
      lat: 29.7008,
      lng: -95.3793,
    },
    {
      id: 6,
      name: "Emergency Aid Coalition",
      address: "5401 Fannin St, Houston, TX 77004",
      phone: "713-528-3663",
      website: "https://www.eachouston.org/",
      lat: 29.726,
      lng: -95.3897,
    },
    {
      id: 7,
      name: "Turning Point Center",
      address: "1701 Jacquelyn St, Houston, TX 77055",
      phone: "713-957-0099",
      website: "https://www.turningpointcenter.org/",
      lat: 29.8035,
      lng: -95.4813,
    },
    {
      id: 8,
      name: "Target Hunger",
      address: "2814 Quitman St, Houston, TX 77026",
      phone: "832-767-1677",
      website: "https://www.targethunger.org/",
      lat: 29.7813,
      lng: -95.332,
    },
    {
      id: 9,
      name: "YMCA International Services Food Pantry",
      address: "3110 Hayes Rd, Houston, TX 77082",
      phone: "713-339-9015",
      website: "https://ymcahouston.org/programs/social-services",
      lat: 29.7314,
      lng: -95.601,
    },
    {
      id: 10,
      name: "St. Joseph Clubhouse Pantry",
      address: "3307 Austin St, Houston, TX 77004",
      phone: "713-523-5958",
      website: "https://www.sjchouston.org/",
      lat: 29.7375,
      lng: -95.373,
    },
  ],
};

function FoodMap({ locations }) {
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

export default function FoodPage() {
  const [zipcode, setZipcode] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const data = placeholderFoodData[zipcode.trim()] || [];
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
              <img src="/food.png" alt="Food assistance" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center relative">
              <div className="absolute top-6 right-6">
                <Link href="/references/food" className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-sm">References</Link>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-teal-700 mb-3">Food & Essentials</h1>
              <p className="text-gray-700 mb-4">
                Find local food banks, pantries, and nutrition programs that serve individuals and families in need.
              </p>
              <p className="text-gray-600 italic">Enter your ZIP code below to explore nearby food resources.</p>
            </div>
          </div>
        </section>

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

        <FoodMap locations={results} />

        {hasSearched && results.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Food Resources near "{zipcode}"</h2>
            <div className="space-y-4">
              {results.map((r) => (
                <div key={r.id} className="bg-white p-4 rounded-lg shadow border-l-4 border-teal-600">
                  <h3 className="font-semibold text-lg">
                    <a href={r.website} target="_blank" rel="noopener noreferrer" className="text-teal-700 hover:underline">{r.name}</a>
                  </h3>
                  <p className="text-gray-600">{r.address}</p>
                  <p className="text-sm text-gray-500 mt-1">Phone: {r.phone}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {hasSearched && results.length === 0 && <p className="text-gray-500 text-center mt-4">No food resources found for "{zipcode}".</p>}
      </div>
    </main>
  );
}
