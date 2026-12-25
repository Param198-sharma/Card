"use client";

import React, { useState } from "react";
import { Download, Lock, Search, Check, Trash2 } from "lucide-react";
import { GuestbookEntry, RsvpSubmission } from "@/types/wedding";

export default function AdminDashboardPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rsvps, setRsvps] = useState<RsvpSubmission[]>([]);
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "attending" | "not_attending">("all");

  const fetchAdminData = async (pwd: string) => {
    setError(null);
    const res = await fetch("/api/admin/rsvps", {
      headers: { "x-admin-password": pwd },
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Authentication failed.");
      return;
    }
    setRsvps(data.rsvps ?? []);
    setGuestbook(data.guestbook ?? []);
    setAuthenticated(true);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchAdminData(password);
  };

  const handleModerate = async (id: string, approved: boolean) => {
    const res = await fetch("/api/admin/guestbook", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({ id, approved }),
    });
    if (res.ok) {
      setGuestbook((prev) =>
        prev.map((item) => (item.id === id ? { ...item, approved } : item))
      );
    }
  };

  const handleDeleteGuestbook = async (id: string) => {
    const res = await fetch(`/api/admin/guestbook?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-password": password },
    });
    if (res.ok) {
      setGuestbook((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredRsvps = rsvps.filter((r) => {
    const matchesSearch = r.guest_name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || r.attendance_status === filter;
    return matchesSearch && matchesFilter;
  });

  const confirmedCount = rsvps.filter((r) => r.attendance_status === "attending").length;
  const declinedCount = rsvps.filter((r) => r.attendance_status === "not_attending").length;
  const totalAttendees = rsvps
    .filter((r) => r.attendance_status === "attending")
    .reduce((sum, r) => sum + (r.guest_count || 1), 0);

  const exportCsv = () => {
    const headers = [
      "Name",
      "Phone",
      "Email",
      "Status",
      "Guests",
      "Events",
      "Dietary",
      "Message",
      "Created At",
    ];
    const rows = filteredRsvps.map((r) => [
      r.guest_name,
      r.phone ?? "",
      r.email ?? "",
      r.attendance_status,
      String(r.guest_count),
      (r.events_attending || []).join("; "),
      r.dietary_preferences ?? "",
      (r.message ?? "").replace(/\n/g, " "),
      r.created_at,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wedding-rsvps.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#F5F0E6] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-[#FFFDF8] border border-[#D9C6A5] p-8 shadow-md space-y-5"
        >
          <div className="text-center">
            <Lock className="w-8 h-8 text-[#71816A] mx-auto" />
            <h1 className="mt-3 font-heading text-3xl text-[#344333]">
              Organizer Dashboard
            </h1>
            <p className="mt-1 text-xs text-[#71816A]">
              Enter the admin password to view RSVPs and moderate the guestbook.
            </p>
          </div>
          {error && <p className="text-sm text-red-700 bg-red-50 p-3 border border-red-200">{error}</p>}
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin Password"
            className="w-full bg-[#F5F0E6] border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333]"
          />
          <button
            type="submit"
            className="w-full py-3 bg-[#344333] hover:bg-[#71816A] text-[#FFFDF8] text-xs tracking-[0.2em] uppercase cursor-pointer"
          >
            Sign In
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F0E6] p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-4xl text-[#344333]">Wedding Admin Dashboard</h1>
            <p className="text-sm text-[#71816A]">Manage RSVPs &amp; Guestbook Blessings</p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#344333] text-[#FFFDF8] text-xs tracking-[0.18em] uppercase cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#FFFDF8] border border-[#D9C6A5] p-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#71816A]">Confirmed RSVPs</p>
            <p className="mt-2 font-heading text-4xl text-[#344333]">{confirmedCount}</p>
          </div>
          <div className="bg-[#FFFDF8] border border-[#D9C6A5] p-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#71816A]">Declined RSVPs</p>
            <p className="mt-2 font-heading text-4xl text-[#344333]">{declinedCount}</p>
          </div>
          <div className="bg-[#FFFDF8] border border-[#D9C6A5] p-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#71816A]">Total Expected Guests</p>
            <p className="mt-2 font-heading text-4xl text-[#344333]">{totalAttendees}</p>
          </div>
        </div>

        {/* RSVP Filters & Table */}
        <div className="bg-[#FFFDF8] border border-[#D9C6A5] p-6 space-y-4">
          <div className="flex flex-wrap gap-3 justify-between">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-[#71816A] absolute left-3 top-3.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search guest by name..."
                className="w-full pl-9 pr-4 py-2.5 bg-[#F5F0E6] border border-[#D9C6A5] text-sm"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as "all" | "attending" | "not_attending")}
              className="bg-[#F5F0E6] border border-[#D9C6A5] px-4 py-2.5 text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="attending">Attending</option>
              <option value="not_attending">Not Attending</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#D9C6A5] text-xs uppercase tracking-wider text-[#71816A]">
                <tr>
                  <th className="py-3 pr-4">Guest</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Count</th>
                  <th className="py-3 pr-4">Events</th>
                  <th className="py-3 pr-4">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9C6A5]/40">
                {filteredRsvps.map((r) => (
                  <tr key={r.id}>
                    <td className="py-3 pr-4 font-medium text-[#344333]">
                      {r.guest_name}
                      <div className="text-xs text-[#71816A]">{r.email || r.phone || "—"}</div>
                    </td>
                    <td className="py-3 pr-4">
                      {r.attendance_status === "attending" ? "Attending" : "Declined"}
                    </td>
                    <td className="py-3 pr-4">{r.guest_count}</td>
                    <td className="py-3 pr-4 text-xs">{(r.events_attending || []).join(", ") || "—"}</td>
                    <td className="py-3 pr-4 text-xs max-w-xs">{r.message || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Guestbook Moderation */}
        <div className="bg-[#FFFDF8] border border-[#D9C6A5] p-6 space-y-4">
          <h2 className="font-heading text-2xl text-[#344333]">Guestbook Moderation</h2>
          <div className="space-y-3">
            {guestbook.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-4 border border-[#D9C6A5]/60 p-4 bg-[#F5F0E6]/40"
              >
                <div>
                  <p className="font-medium text-[#344333]">
                    {entry.guest_name} — <span className="italic">{entry.wishes}</span>
                  </p>
                  <p className="text-sm text-[#344333]/80 mt-1">{entry.message}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleModerate(entry.id, !entry.approved)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs uppercase tracking-wider border cursor-pointer ${
                      entry.approved
                        ? "bg-[#71816A] text-[#FFFDF8] border-[#71816A]"
                        : "bg-[#FFFDF8] text-[#344333] border-[#D9C6A5]"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {entry.approved ? "Approved" : "Approve"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteGuestbook(entry.id)}
                    aria-label="Delete entry"
                    className="p-1.5 text-red-700 hover:bg-red-50 border border-red-200 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
