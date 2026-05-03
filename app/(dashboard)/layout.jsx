"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";

export default function DashboardLayout({ children }) {
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-5xl mx-auto flex justify-between">
          <h1 className="text-xl font-bold">Maju Jaya IT</h1>

          <div className="flex gap-4">
            <Link href="/dashboard">Dashboard</Link>

            <button onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}