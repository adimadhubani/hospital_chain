import { db } from "@/firebase/clientApp";
import { collection, getDocs } from "firebase/firestore";

export async function GET() {
  const snap = await getDocs(collection(db, "doctors"));
  const doctors = [];
  snap.forEach((doc) => doctors.push({ id: doc.id, ...doc.data() }));
  return new Response(JSON.stringify(doctors), { status: 200 });
}
