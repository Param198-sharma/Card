"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

export function RsvpSection() {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [attendance, setAttendance] = useState<"attending" | "not_attending">("attending");
  const [guestCount, setGuestCount] = useState(1);
  const [eventsAttending, setEventsAttending] = useState<string[]>(
    weddingConfig.events.map((e) => e.title)
  );
  const [dietary, setDietary] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleEvent = (title: string) => {
    setEventsAttending((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (guestName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guest_name: guestName,
          phone,
          email,
          attendance_status: attendance,
          guest_count: guestCount,
          events_attending: eventsAttending,
          dietary_preferences: dietary,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit RSVP. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp" className="py-24 px-4 sm:px-8 bg-[#FFFDF8] border-t border-[#D9C6A5]/40">
      <div className="max-w-2xl mx-auto">
        <div className="text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
            Kindly Respond
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#344333]">
            RSVP
          </h2>
          <GoldDivider />
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-10 bg-[#F5F0E6] border border-[#D9C6A5] p-10 text-center shadow-sm"
          >
            <CheckCircle2 className="w-12 h-12 text-[#71816A] mx-auto" />
            <h3 className="mt-4 font-heading text-3xl text-[#344333]">
              Thank You
            </h3>
            <p className="mt-3 text-base text-[#344333]/85 leading-relaxed">
              Your presence means the world to us. Thank you for being part of our special celebration!
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 bg-[#F5F0E6] paper-texture border border-[#D9C6A5] p-6 sm:p-10 space-y-6 shadow-sm"
          >
            {error && (
              <div className="flex items-start gap-2.5 p-4 bg-[#FFFDF8] border border-red-300 text-red-800 text-sm">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="rsvp-name" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                Full Name *
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#FFFDF8] border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rsvp-phone" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#FFFDF8] border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
                />
              </div>
              <div>
                <label htmlFor="rsvp-email" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                  Email (Optional)
                </label>
                <input
                  id="rsvp-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#FFFDF8] border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                Will You Attend? *
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttendance("attending")}
                  className={`py-3 text-xs tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                    attendance === "attending"
                      ? "bg-[#344333] text-[#FFFDF8] border-[#344333]"
                      : "bg-[#FFFDF8] text-[#344333] border-[#D9C6A5]"
                  }`}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance("not_attending")}
                  className={`py-3 text-xs tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                    attendance === "not_attending"
                      ? "bg-[#344333] text-[#FFFDF8] border-[#344333]"
                      : "bg-[#FFFDF8] text-[#344333] border-[#D9C6A5]"
                  }`}
                >
                  Regretfully Decline
                </button>
              </div>
            </div>

            {attendance === "attending" && (
              <>
                <div>
                  <label htmlFor="rsvp-count" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-count"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full bg-[#FFFDF8] border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                    Events Attending
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {weddingConfig.events.map((ev) => (
                      <label
                        key={ev.id}
                        className="flex items-center gap-2.5 bg-[#FFFDF8] border border-[#D9C6A5] px-3.5 py-2.5 text-sm text-[#344333] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={eventsAttending.includes(ev.title)}
                          onChange={() => toggleEvent(ev.title)}
                          className="accent-[#71816A]"
                        />
                        <span>{ev.title}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="rsvp-dietary" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                    Dietary Preferences (Optional)
                  </label>
                  <input
                    id="rsvp-dietary"
                    type="text"
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    placeholder="e.g., Vegetarian, Jain, Gluten-free, Allergies"
                    className="w-full bg-[#FFFDF8] border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
                  />
                </div>
              </>
            )}

            <div>
              <label htmlFor="rsvp-message" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                Message for the Couple (Optional)
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a warm note for Ananya & Vikram..."
                className="w-full bg-[#FFFDF8] border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#344333] hover:bg-[#71816A] disabled:opacity-60 text-[#FFFDF8] text-xs tracking-[0.24em] uppercase border border-[#D9C6A5] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? "Submitting RSVP..." : "Confirm RSVP"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
