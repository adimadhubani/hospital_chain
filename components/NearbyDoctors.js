"use client";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/firebase/clientApp";
import haversine from "@/utils/haversine";
import DoctorCard from "./DoctorCard";

export default function NearbyDoctors({ userLoc, filter }) {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDocs = async () => {
      const q = query(collection(db, "doctors"), where("available", "==", true));
      const snap = await getDocs(q);
      let list = [];
      snap.forEach((doc) => list.push({ id: doc.id, ...doc.data() }));

      if (userLoc) {
        list = list.filter((doc) => {
          const dist = haversine(userLoc.lat, userLoc.lng, doc.lat, doc.lng);
          return dist <= 20;
        });
      }
      if (filter) list = list.filter((d) => d.specialty === filter);
      setDoctors(list);
    };
    fetchDocs();
  }, [userLoc, filter]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {doctors.map((doc) => (
        <DoctorCard key={doc.id} doctor={doc} />
      ))}
    </div>
  );
}
