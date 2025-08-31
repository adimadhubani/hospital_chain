"use client";
import { useState } from "react";
import { db } from "@/firebase/clientApp";
import { doc, setDoc } from "firebase/firestore";
import { useAuth } from "@/firebase/AuthContext";

export default function RegisterDoctor() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: "", specialty: "", lat: "", lng: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Login first!");
    await setDoc(doc(db, "doctors", user.uid), {
      ...form,
      available: true,
      lat: parseFloat(form.lat),
      lng: parseFloat(form.lng),
    });
    alert("Doctor registered!");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold">Doctor Registration</h2>
      <input placeholder="Name" className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Specialty" className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, specialty: e.target.value })} />
      <input placeholder="Latitude" className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, lat: e.target.value })} />
      <input placeholder="Longitude" className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, lng: e.target.value })} />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Register
      </button>
    </form>
  );
}
