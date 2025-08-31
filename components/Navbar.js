"use client";
import Link from "next/link";
import { useAuth } from "@/firebase/AuthContext";

export default function Navbar() {
  const { user, loginWithGoogle, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center p-4 bg-blue-600 text-white">
      <Link href="/" className="font-bold">MultiHospital</Link>
      <div className="space-x-4">
        <Link href="/doctor/register">Register Doctor</Link>
        {user ? (
          <>
            <span>{user.displayName}</span>
            <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
              Logout
            </button>
          </>
        ) : (
          <button onClick={loginWithGoogle} className="bg-green-500 px-3 py-1 rounded">
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
