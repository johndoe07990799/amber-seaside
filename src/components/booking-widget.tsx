"use client";

import { useState } from "react";
import { CalendarDays, Users, BedDouble } from "lucide-react";
import { hotel } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function BookingWidget({ className }: { className?: string }) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);

  const today = new Date().toISOString().split("T")[0];

  return (
    <form
      action={hotel.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "grid grid-cols-1 gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]",
        className,
      )}
    >
      <label className="flex min-w-0 flex-col gap-2 bg-white px-5 py-4 text-left">
        <span className="label flex items-center gap-1.5 text-ink-soft/70">
          <CalendarDays size={13} className="text-amber-500" /> Check in
        </span>
        <input
          type="date"
          min={today}
          required
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full min-w-0 bg-transparent text-sm text-ink outline-none cursor-pointer"
        />
      </label>

      <label className="flex min-w-0 flex-col gap-2 bg-white px-5 py-4 text-left">
        <span className="label flex items-center gap-1.5 text-ink-soft/70">
          <CalendarDays size={13} className="text-amber-500" /> Check out
        </span>
        <input
          type="date"
          min={checkIn || today}
          required
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full min-w-0 bg-transparent text-sm text-ink outline-none cursor-pointer"
        />
      </label>

      <label className="flex min-w-0 flex-col gap-2 bg-white px-5 py-4 text-left">
        <span className="label flex items-center gap-1.5 text-ink-soft/70">
          <Users size={13} className="text-amber-500" /> Guests
        </span>
        <select
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="w-full min-w-0 bg-transparent text-sm text-ink outline-none cursor-pointer"
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </select>
      </label>

      <label className="flex min-w-0 flex-col gap-2 bg-white px-5 py-4 text-left">
        <span className="label flex items-center gap-1.5 text-ink-soft/70">
          <BedDouble size={13} className="text-amber-500" /> Rooms
        </span>
        <select
          value={roomsCount}
          onChange={(e) => setRoomsCount(Number(e.target.value))}
          className="w-full min-w-0 bg-transparent text-sm text-ink outline-none cursor-pointer"
        >
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Room" : "Rooms"}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="bg-ink px-6 py-4 text-sm tracking-wide text-sand transition-colors hover:bg-amber-600 cursor-pointer sm:col-span-2 lg:col-span-1"
      >
        Check Availability
      </button>
    </form>
  );
}
