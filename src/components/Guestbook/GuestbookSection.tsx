"use client";

import React, { useEffect, useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

interface PublicGuestbookEntry {
  id: string;
  guest_name: string;
  wishes: string;
  message: string;
  created_at: string;
}

export function GuestbookSection() {
  const [entries, setEntries] = useState<PublicGuestbookEntry[]>([]);
  const [guestName, setGuestName] = useState("");
  const [wishes, setWishes] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/guestbook")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.entries)) {
          setEntries(data.entries);
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guest_name: guestName, wishes, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Could not submit your blessing.");
      } else {
        setFeedback("Thank you! Your blessing has been submitted for moderation.");
        setGuestName("");
        setWishes("");
        setMessage("");
      }
    } catch {
      setFeedback("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="guestbook" className="py-24 px-4 sm:px-8 bg-[#F5F0E6] paper-texture">
      <div className="max-w-5xl mx-auto">
        <div className="text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
            Digital Guestbook
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#344333]">
            Send Your Blessings
          </h2>
          <GoldDivider />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <form
            onSubmit={handleSubmit}
            className="bg-[#FFFDF8] border border-[#D9C6A5] p-6 sm:p-8 space-y-5 shadow-sm h-fit"
          >
            <div>
              <label htmlFor="gb-name" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                Your Name *
              </label>
              <input
                id="gb-name"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your full name"
                className="w-full bg-[#F5F0E6]/50 border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
              />
            </div>

            <div>
              <label htmlFor="gb-wishes" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                Your Wishes *
              </label>
              <input
                id="gb-wishes"
                type="text"
                required
                value={wishes}
                onChange={(e) => setWishes(e.target.value)}
                placeholder="e.g., Wishing you a lifetime of love & laughter"
                className="w-full bg-[#F5F0E6]/50 border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
              />
            </div>

            <div>
              <label htmlFor="gb-message" className="block text-xs tracking-[0.2em] uppercase text-[#344333] mb-2">
                Message for the Couple *
              </label>
              <textarea
                id="gb-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a heartfelt note..."
                className="w-full bg-[#F5F0E6]/50 border border-[#D9C6A5] px-4 py-3 text-sm text-[#344333] focus:outline-none focus:border-[#71816A]"
              />
            </div>

            {feedback && (
              <p className="text-sm text-[#71816A] bg-[#F5F0E6] border border-[#D9C6A5] p-3">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-[#344333] hover:bg-[#71816A] text-[#FFFDF8] text-xs tracking-[0.22em] uppercase border border-[#D9C6A5] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Heart className="w-4 h-4" />}
              {submitting ? "Sending..." : "Send Blessings"}
            </button>
          </form>

          <div className="space-y-4">
            {entries.length === 0 ? (
              <div className="bg-[#FFFDF8] border border-[#D9C6A5] p-8 text-center text-sm text-[#344333]/70">
                Be the first to leave a blessing for the couple. Approved messages will appear here.
              </div>
            ) : (
              entries.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-[#FFFDF8] border border-[#D9C6A5] p-6 shadow-sm"
                >
                  <p className="font-subheading text-lg text-[#344333]">{entry.wishes}</p>
                  <p className="mt-2 text-sm text-[#344333]/80 leading-relaxed">
                    {entry.message}
                  </p>
                  <p className="mt-3 text-xs tracking-[0.2em] uppercase text-[#71816A]">
                    &mdash; {entry.guest_name}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
