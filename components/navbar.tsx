"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");

  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    setIsLoggedIn(!!token);
    setRole(storedRole || "");
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/logout-api", { method: "POST" });
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  }

  const navLinkClass = (href: string) =>
    `transition-colors ${
      pathname === href
        ? "text-blue-700 font-semibold"
        : "text-slate-600 hover:text-blue-600"
    }`;

  return (
    <nav className="bg-white shadow-md border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <Link href="/" className="text-xl font-bold text-blue-700">
            <b>UMS</b>
          </Link>
        </div>

        <div className="flex items-center gap-6 font-medium">
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact Us
          </Link>

          {isLoggedIn ? (
            <>
              <Link href="/my-profile" className={navLinkClass("/my-profile")}>
                My Profile
              </Link>

              <Link href="/update-user" className={navLinkClass("/update-user")}>
                Update Profile
              </Link>

              {role === "ADMIN" && (
                <>
                <Link href="/list-users" className={navLinkClass("/list-users")}>
                  List Users
                </Link>
                <Link href="/api-docs" className={navLinkClass("/api-docs")}>
                  API Docs
                  </Link>
                </>
              )}

              <button
                onClick={handleLogout}
                className="rounded-md bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={("/login")}>
                Log-in
              </Link>

              <Link
                href="/register"
                className="rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}