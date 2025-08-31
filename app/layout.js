"use client";
import { AuthContextProvider } from "@/firebase/AuthContext";
import Navbar from "@/components/Navbar";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthContextProvider>
          <Navbar />
          <main className="p-4">{children}</main>
        </AuthContextProvider>
      </body>
    </html>
  );
}
