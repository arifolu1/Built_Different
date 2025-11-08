"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Map, Marker, Overlay } from "pigeon-maps";
import "../globals.css";

const placeholderCommunityData = {
  "77002": [
    {
      id: 1,
      name: "Crime Stoppers of Houston",
      description: "Anonymous crime reporting, prevention education, and community safety workshops.",
      address: "3001 Main St, Houston, TX 77002",
      phone: "713-521-4600",
      website: "https://crime-stoppers.org/",
      lat: 29.7443,
      lng: -95.3787,
    },
    {
      id: 2,
      name: "Houston Police Department – Central Patrol",
      description: "Neighborhood safety, patrol services, and emergency response.",
      address: "61 Riesner St, Houston, TX 77002",
      phone: "713-247-4400",
      website: "https://www.houstontx.gov/police/",
      lat: 29.7613,
      lng: -95.3775,
    },
    {
      id: 3,
      name: "American Red Cross Greater Houston",
      description: "Disaster relief, emergency response, and volunteer training.",
      address: "2700 Southwest Fwy, Houston, TX 77098",
      phone: "713-526-8300",
      website: "https://www.redcross.org/local/texas/gulf-coast.html",
      lat: 29.7345,
      lng: -95.4168,
    },
    {
      id: 4,
      name: "Houston Fire Department Station 8",
      description: "Emergency fire and medical response for central Houston.",
      address: "1919 Louisiana St, Houston, TX 77002",
      phone: "832-394-6700",
      website: "https://www.houstontx.gov/fire/",
      lat: 29.7521,
      lng: -95.373,
    },
    {
      id: 5,
      name: "Neighborhood Centers Inc. (BakerRipley)",
      description: "Community engagement, disaster preparedness, and family safety programs.",
      address: "6500 Rookin St, Houston, TX 77074",
      phone: "713-273-3700",
      website: "https://www.bakerripley.org/",
      lat: 29.7095,
      lng: -95.4981,
    },
    {
      id: 6,
      name: "Houston Emergency Center (HEC)",
      description: "911 call dispatch and disaster coordination for Houston residents.",
      address: "5320 N Shepherd Dr, Houston, TX 77091",
      phone: "713-884-4500",
      website: "https://www.houstontx.gov/oem/",
      lat: 29.8475,
      lng: -95.4133,
    },
    {
      id: 7,
      name: "Houston CERT (Community Emergency Response Team)",
      description: "Volunteer emergency training and crisis response support.",
      address: "5320 N Shepherd Dr, Houston, TX 77091",
      phone: "713-884-4500",
      website: "https://www.houstonoem.org/cert",
      lat: 29.8475,
      lng: -95.4133,
    },
    {
      id: 8,
      name: "Harris County Sheriff’s Office",
      description: "Public safety enforcement and community partnership programs.",
      address: "1200 Baker St, Houston, TX 77002",
      phone: "713-755-6044",
      website: "https://www.harriscountyso.org/",
      lat: 29.7627,
      lng: -95.3672,
    },
    {
      id: 9,
      name: "Houston Office of Emergency Management",
      description: "Preparedness programs, alerts, and safety resources.",
      address: "5320 N Shepherd Dr, Houston, TX 77091",
      phone: "713-884-4500",
      website: "https://www.houstonoem.org/",
      lat: 29.8475,
      lng: -95.4133,
    },
    {
      id: 10,
      name: "Houston Volunteer Lawyers",
      description: "Free legal assistance for victims of crime and disaster survivors.",
      address: "1111 Bagby St, Houston, TX 77002",
      phone: "713-228-0735",
      website: "https://www.makejusticehappen.org/",
      lat: 29.7596,
      lng: -95.369,
    },
  ],
};

function CommunityMap({ locations }) {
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

export default function CommunityPage() {
  const [zipcode, setZipcode] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const data = placeholderCommunityData[zipcode.trim()] || [];
    setHasSearched(true);
    setResults(data);
  };

  return (
    <main className="flex flex-col items-center min-h-screen bg-gray-50 p-8 md:p-16">
      <div className="w-full max-w-5xl">
        <Link href="/" className="text-teal-700 hover:text-teal-900 font-semibold mb-6 block">&larr; Back to Dashboard</Link>

        {/* Hero */}
        <section className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-200 mb-12 relative">
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-full">
              <img src="/community.png" alt="Community safety programs" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center relative">
              <div className="absolute top-6 right-6">
                <Link href="/references/community" className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-sm">
                  References
                </Link>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-teal-700 mb-3">Community & Safety</h1>
              <p className="text-gray-700 mb-4">
                Connect with local emergency programs, volunteer groups, and public safety organizations working to make Houston communities safer and stronger.
              </p>
              <p className="text-gray-600 italic">Enter your ZIP code below to explore community safety resources near you.</p>
            </div>
          </div>
        </section>

        {/* Search */}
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

        <CommunityMap locations={results} />

        {hasSearched && results.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Community & Safety Resources near "{zipcode}"</h2>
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

        {hasSearched && results.length === 0 && <p className="text-gray-500 text-center mt-4">No community resources found for "{zipcode}".</p>}
      </div>
    </main>
  );
}
