"use client";
import { useEffect, useState } from "react";
import NearbyDoctors from "@/components/NearbyDoctors";

export default function HomePage() {
  const [userLoc, setUserLoc] = useState(null);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => console.error(err)
    );
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Nearby Doctors</h1>
      <select onChange={(e) => setFilter(e.target.value)} className="border p-2 mb-4">
        <option value="">All</option>
        <option value="Physician">Physician</option>
        <option value="Surgeon">Surgeon</option>
      </select>
      <NearbyDoctors userLoc={userLoc} filter={filter} />
    </div>
  );
}
