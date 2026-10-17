"use client";

import { useState } from "react";

type Marker = [number, number];
type Region = { name: string; places: string[] };

const clouds: {
  name: string;
  count: number;
  markers: Marker[];
  regions: Region[];
}[] = [
  {
    name: "LoxaMail Cloud",
    count: 8,
    markers: [
      [23.111, 36.161],
      [17.156, 35.25],
      [27.725, 41.2],
      [28.6, 31.769],
      [51.361, 22.1],
      [52.411, 23.722],
      [49.964, 22.717],
      [78.839, 58.721],
    ],
    regions: [
      { name: "Americas", places: ["Dallas", "Los Angeles", "Miami", "Washington, D.C."] },
      { name: "Europe", places: ["Amsterdam", "Frankfurt", "London"] },
      { name: "Asia and Oceania", places: ["Singapore"] },
    ],
  },
  {
    name: "AWS",
    count: 27,
    markers: [
      [28.5, 31.769],
      [26.944, 30.979],
      [16.111, 32.845],
      [16.333, 26.96],
      [29.556, 27.031],
      [37.047, 76.594],
      [48.261, 21.397],
      [49.964, 22.717],
      [50.653, 24.62],
      [52.411, 23.722],
      [52.372, 25.689],
      [52.553, 27.06],
      [49.756, 29.795],
      [55.019, 17.105],
      [64.044, 40.978],
      [65.106, 42.14],
      [55.117, 84.037],
      [70.244, 45.995],
      [71.803, 47.208],
      [78.839, 58.721],
      [79.681, 64.14],
      [81.714, 43.669],
      [88.803, 34.08],
      [87.639, 34.79],
      [85.272, 32.723],
      [92.003, 84.001],
      [90.267, 86.829],
    ],
    regions: [
      { name: "Americas", places: ["N. Virginia", "Ohio", "N. California", "Oregon", "Canada (Central)", "São Paulo"] },
      { name: "Europe", places: ["Ireland", "London", "Paris", "Frankfurt", "Zurich", "Milan", "Spain", "Stockholm"] },
      { name: "Asia and Oceania", places: ["Mumbai", "Hyderabad", "Singapore", "Jakarta", "Hong Kong", "Tokyo", "Osaka", "Seoul", "Sydney", "Melbourne"] },
      { name: "Middle East and Africa", places: ["Bahrain", "UAE", "Cape Town"] },
    ],
  },
  {
    name: "Google Cloud",
    count: 36,
    markers: [
      [23.372, 30.075],
      [27.778, 35.86],
      [28.475, 31.668],
      [26.944, 31.008],
      [23.111, 36.161],
      [16.339, 26.96],
      [17.156, 35.25],
      [18.919, 30.434],
      [18.017, 33.728],
      [29.564, 27.031],
      [27.95, 28.359],
      [37.047, 76.594],
      [30.369, 83.699],
      [49.964, 22.717],
      [52.411, 23.722],
      [51.897, 21.332],
      [51.061, 23.478],
      [57.556, 16.214],
      [52.372, 25.689],
      [52.553, 27.06],
      [52.136, 27.34],
      [50.653, 24.62],
      [48.972, 30.678],
      [55.836, 22.201],
      [59.661, 36.664],
      [70.244, 45.995],
      [71.447, 39.155],
      [78.839, 58.721],
      [79.681, 64.14],
      [81.714, 43.669],
      [83.483, 42.406],
      [88.803, 34.08],
      [87.639, 34.79],
      [85.272, 32.723],
      [92.003, 84.001],
      [90.267, 86.829],
    ],
    regions: [
      { name: "Americas", places: ["Iowa", "South Carolina", "N. Virginia", "Columbus, Ohio", "Dallas", "Oregon", "Los Angeles", "Salt Lake City", "Las Vegas", "Montréal", "Toronto", "São Paulo", "Santiago"] },
      { name: "Europe", places: ["London", "Frankfurt", "Netherlands", "Belgium", "Finland", "Zurich", "Milan", "Turin", "Paris", "Madrid", "Warsaw"] },
      { name: "Asia and Oceania", places: ["Mumbai", "Delhi", "Singapore", "Jakarta", "Hong Kong", "Taiwan", "Tokyo", "Osaka", "Seoul", "Sydney", "Melbourne"] },
      { name: "Middle East and Africa", places: ["Tel Aviv"] },
    ],
  },
];

export default function ManagedCloudDataCentres() {
  const [active, setActive] = useState(0);
  const cloud = clouds[active];

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white sm:p-10 lg:p-14">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="max-w-[720px]">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-blue-300">
            Global data centres
          </p>
          <h2 className="font-display mt-3.5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Choose from 71 data centre locations worldwide
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Run your server where your customers are, across LoxaMail Cloud, AWS
            and Google Cloud.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Choose your cloud"
          className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/20 p-1"
        >
          {clouds.map((option, index) => (
            <button
              key={option.name}
              type="button"
              role="tab"
              aria-selected={active === index}
              onClick={() => setActive(index)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === index
                  ? "bg-white text-slate-950"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {option.name}{" "}
              <span className={active === index ? "text-blue-600" : "text-blue-300"}>
                {option.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-9 aspect-[1000/387] w-full">
        <div
          className="absolute inset-0 bg-center bg-no-repeat"
          style={{ backgroundImage: "url(/world-map.svg)", backgroundSize: "100% 100%" }}
        />
        {cloud.markers.map(([left, top], index) => (
          <span
            key={`${cloud.name}-${index}`}
            className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300 ring-2 ring-slate-950"
            style={{ left: `${left}%`, top: `${top}%` }}
          />
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/15 pt-7 sm:grid-cols-2 lg:grid-cols-4">
        {cloud.regions.map((region) => (
          <div key={region.name} className="min-w-0">
            <div className="text-xs font-semibold uppercase tracking-[.1em] text-blue-300">
              {region.name}
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
              {region.places.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-7 text-sm leading-6 text-slate-400">
        You choose the location when you order. For audiences in Pakistan and the
        Gulf, AWS offers Mumbai, Hyderabad, Bahrain and the UAE, and Google Cloud
        offers Mumbai, Delhi and Tel Aviv.
      </p>
    </div>
  );
}
