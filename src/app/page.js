"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Map, Marker, Overlay } from "pigeon-maps";
import { Search, MapPin } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import "./globals.css";

const placeholderResources = {
  "77002": [
    {
      id: 1,
      category: "Housing Assistance",
      name: "New Hope Housing at Harrisburg",
      description: "Affordable housing with case management and support.",
      address: "3315 Harrisburg Blvd, Houston, TX 77003",
      phone: "713-222-0290",
      website: "https://www.newhopehousing.com/",
      lat: 29.7446,
      lng: -95.3436,
    },
    {
      id: 2,
      category: "Food Assistance",
      name: "Houston Food Bank",
      description: "Groceries, meals, and food programs for low-income families.",
      address: "535 Portwall St, Houston, TX 77029",
      phone: "832-369-9390",
      website: "https://www.houstonfoodbank.org/",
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
      website: "https://www.bakerripley.org/",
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
      website: "https://www.legacycommunityhealth.org/",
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
      website: "https://houstonlibrary.org/",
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
      website: "https://www.ridemetro.org/",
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
      website: "https://www.goodwillhouston.org/",
      lat: 29.7562,
      lng: -95.3812,
    },
    {
      id: 14,
      category: "Community & Safety",
      name: "Neighborhood Watch Alliance",
      description:
        "Community safety programs, volunteer patrols, and local neighborhood improvement initiatives.",
      address: "600 Jefferson St, Houston, TX 77002",
      phone: "713-555-0199",
      website: "https://www.houstontx.gov/police/",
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
      website: "https://www.sohmission.org/",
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
      website: "https://www.beaconhomeless.org/",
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
      website: "https://www.ccschouston.org/",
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
      website: "https://www.harrishealth.org/",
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
      website: "https://www.hccs.edu/",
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
      website: "https://www.ridemetro.org/",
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
      website: "https://www.wrksolutions.com/",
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
      website: "https://www.houstontx.gov/police/",
      lat: 29.7556,
      lng: -95.3657,
    },
  ],
};


// --- Map Component ---
function PigeonMapComponent({ locations }) {
  const [center, setCenter] = useState([29.7604, -95.3698]); // Houston, TX
  const [zoom, setZoom] = useState(4);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (locations && locations.length > 0) {
      setCenter([locations[0].lat, locations[0].lng]);
      setZoom(13);
      setSelected(null);
    }
  }, [locations]);

  if (!locations || locations.length === 0) return null;

  return (
    <div
      className="mt-10 mb-12 rounded-lg overflow-hidden shadow-lg border border-stone-200"
      style={{ height: "400px", width: "100%" }}
    >
      <Map height={400} center={center} zoom={zoom}>
        {locations.map((loc) => (
          <Marker
            key={loc.id}
            width={40}
            anchor={[loc.lat, loc.lng]}
            color={loc.type === "housing" ? "#008080" : "#c53030"}
            onClick={() => setSelected(loc)}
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

// --- Resource Card ---
function ResourceCard({ title, description, href = "#" }) {
  return (
    <Link
      href={href}
      className="block p-6 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-200 border-t-4 border-teal-600"
    >
      <h3 className="text-xl font-semibold text-stone-900 mb-2">{title}</h3>
      <p className="text-stone-600">{description}</p>
      <div className="text-teal-600 font-semibold mt-4 inline-block">
        Learn more →
      </div>
    </Link>
  );
}

// --- Search Bar ---
function SearchBar({ zipcode, setZipcode, keyword, setKeyword, handleSearch }) {
  const [focused, setFocused] = useState(false);

  return (
    <form
      onSubmit={handleSearch}
      className="flex flex-wrap justify-center items-center gap-3"
    >
      {/* Keyword Input */}
      <div
        className={`flex items-center bg-white rounded-full px-4 py-2 shadow-sm border transition-all duration-300 ${
          focused ? "ring-2 ring-teal-500 border-teal-500" : "border-stone-200"
        }`}
      >
        <Search size={18} className="text-teal-600" />
        <input
          type="text"
          placeholder="Search by keyword (e.g., food, housing, SNAP)..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="ml-2 bg-transparent outline-none text-black w-48 md:w-72 placeholder-gray-600"
          style={{ WebkitTextFillColor: "#000000" }}
        />
      </div>

      {/* ZIP Code Input */}
      <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm border border-stone-200">
        <MapPin size={18} className="text-teal-600" />
        <input
          type="text"
          name="zipcode"
          value={zipcode}
          onChange={(e) => setZipcode(e.target.value)}
          placeholder="ZIP code"
          className="ml-2 bg-transparent outline-none text-black w-28 md:w-40 placeholder-gray-600"
          style={{ WebkitTextFillColor: "#000000" }}
        />
        <button
          type="submit"
          className="ml-3 bg-teal-600 hover:bg-teal-700 text-white rounded-full px-3 py-1.5 flex items-center justify-center transition-colors"
          title="Search"
        >
          ➜
        </button>
      </div>

      {/* Hotline Link */}
      <div className="flex items-center text-sm md:text-base text-stone-700 font-semibold">
        ☎️{" "}
        <a
          href="tel:2136720767"
          className="text-teal-600 hover:text-teal-700 font-bold underline ml-1"
        >
          Call ((213) 672-0767))
        </a>
      </div>
    </form>
  );
}

// --- Main Page ---
export default function HomePage() {
  const router = useRouter();
  const [zipcode, setZipcode] = useState("");
  const [keyword, setKeyword] = useState("");

  // ✅ UPDATED handleSearch
  const handleSearch = (e) => {
    e.preventDefault();

    const zip = zipcode.trim();
    const key = keyword.trim().toLowerCase();

    // Case 1: No ZIP
    if (!zip) {
      toast.error("Please enter a ZIP code.", {
        style: {
          background: "#fff",
          border: "1px solid #0d9488",
          color: "#0d9488",
          fontWeight: "600",
        },
        icon: "⚠️",
      });
      return;
    }

    // ✅ Case 2: ZIP only — redirect to /results
    if (!key) {
      router.push(`/results?zip=${zip}`);
      return;
    }

    // ✅ Case 3: ZIP + Keyword — search through *all ZIPs & categories*
    let allResults = [];
    Object.values(placeholderResources).forEach((resources) => {
      allResults = allResults.concat(resources);
    });

    const filtered = allResults.filter((item) => {
      const searchable = `${item.name} ${item.description} ${item.category}`.toLowerCase();
      return searchable.includes(key);
    });

    if (filtered.length === 0) {
      toast.error(`No results found for "${keyword}" near ${zip}.`, {
        style: {
          background: "#fff",
          border: "1px solid #0d9488",
          color: "#0d9488",
          fontWeight: "600",
        },
        icon: "🔍",
      });
      return;
    }

    router.push(`/results?keyword=${encodeURIComponent(keyword)}&zip=${zip}`);
  };

  return (
    <main className="min-h-screen bg-stone-50 text-stone-800 px-6 md:px-12 py-10">
      <Toaster position="top-center" />

      {/* Header Section */}
      <header className="flex flex-col items-center text-center mb-12 border-b border-stone-200 pb-8">
        {/* Top Bar: Logo + Search */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center mb-8">
          <Link
            href="/"
            className="flex justify-center md:justify-start w-full md:w-auto mb-4 md:mb-0"
          >
            <img
              src="/logo1.png"
              alt="Excess of Access Logo"
              className="w-36 md:w-44 hover:opacity-90 transition-opacity duration-200"
            />
          </Link>

          <div className="flex justify-center md:justify-end w-full md:w-auto">
            <SearchBar
              zipcode={zipcode}
              setZipcode={setZipcode}
              keyword={keyword}
              setKeyword={setKeyword}
              handleSearch={handleSearch}
            />
          </div>
        </div>

        <h1 className="text-5xl font-extrabold text-teal-700 mb-3 tracking-tight">
          Excess of Access
        </h1>
        <p className="text-lg text-stone-600 max-w-2xl">
          Connecting underserved communities with unclaimed resources — find
          housing, food, and energy support near you.
        </p>
      </header>

      {/* Welcome Section */}
      <section className="mt-16 mb-16 text-center animate-fadeIn">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-md border border-stone-200 overflow-hidden flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 w-full">
            <img
              src="/fam_2.jpg"
              alt="Happy family smiling together at home"
              className="w-full h-64 md:h-full object-cover"
            />
          </div>

          <div className="p-8 md:p-12 text-left md:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-extrabold text-teal-700 mb-4 text-center md:text-left">
              Welcome to Excess of Access
            </h2>
            <p className="text-lg text-stone-700 leading-relaxed">
              Our mission is simple — to connect underserved communities with
              vital local resources that make life easier. Whether you’re
              looking for affordable housing, food assistance, or help with
              energy bills, we’re here to guide you every step of the way.
            </p>
            <p className="mt-4 text-stone-600 italic">
              Start by entering your ZIP code above to explore nearby programs
              and services.
            </p>
          </div>
        </div>
      </section>

      {/* Browse Section */}
      <section className="mt-8 mb-16">
        <h2 className="text-3xl font-bold text-stone-900 mb-6 text-center">
          Browse Resources by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <ResourceCard
            href="/housing"
            title="Housing, Infrastructure, & Energy"
            description="Find affordable housing programs, public works resources, rent support, and neighborhood improvement initiatives."
          />
          <ResourceCard
            href="/foodstamps"
            title="Food and Essentials"
            description="Locate food pantries, meal programs, and essential supply drives available near you."
          />
          <ResourceCard
            href="/community"
            title="Community and Safety"
            description="Connect with local safety initiatives, neighborhood watch programs, and emergency support services."
          />
          <ResourceCard
            href="/health"
            title="Health and Wellness"
            description="Access local clinics, mental health services, and wellness programs to support a healthier community."
          />
          <ResourceCard
            href="/education"
            title="Education & Youth"
            description="Discover tutoring, after-school programs, scholarships, and community learning opportunities in your area"
          />
          <ResourceCard
            href="/jobs"
            title="Jobs and Opportunities"
            description="Explore employment assistance, job training, and career development programs in your area."
          />
        </div>
      </section>
    </main>
  );
}
