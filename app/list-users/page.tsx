"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export default function ListUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const router = useRouter();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/list-users-api", {
          method: "GET",
          credentials: "same-origin",
        });

        const data = await response.json();

        if (!response.ok) {
          setMessage(data.message || "Failed to load users");
          setLoading(false);

          if (response.status === 401) {
            setTimeout(() => router.push("/login"), 1500);
          }

          if (response.status === 403) {
            setTimeout(() => router.push("/my-profile"), 1500);
          }

          return;
        }

        setUsers(data.users || []);
      } catch (error) {
        setMessage("Something went wrong while loading users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl">
        <div className="bg-blue-600 px-8 py-6">
          <h1 className="text-2xl font-bold text-white">All User Profiles</h1>
          <p className="mt-1 text-sm text-blue-100">
            Admin-only list of registered users
          </p>
        </div>

        <div className="p-6 md:p-8">
          {loading && (
            <div className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
              Loading users...
            </div>
          )}

          {!loading && message && (
            <div className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
              {message}
            </div>
          )}

          {!loading && !message && (
            <div className="overflow-x-auto">
              <table className="min-w-full overflow-hidden rounded-xl border border-slate-200">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-blue-700">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-blue-700">
                      Email
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-blue-700">
                      Role
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-blue-700">
                      Created At
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr
                      key={user.id}
                      className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      <td className="px-4 py-3 text-sm text-slate-800">
                        {user.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {user.email}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            user.role === "ADMIN"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {users.length === 0 && (
                <div className="mt-4 rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
                  No users found.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}