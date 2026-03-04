"use client";

import { useState } from "react";
import Link from "next/link";
import DatePicker from "../components/ui/DatePicker";

export default function FutureBookingPage() {
  const [selectedDate, setSelectedDate] = useState("");

  const minDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  };

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-3xl font-bold text-foreground">Future booking</h1>
        <p className="mb-8 text-zinc-500">
          Schedule your order for a later date. Choose a date and we’ll have it ready when you need it.
        </p>

        <div className="rounded-2xl border border-border-color bg-secondary-bg p-8">
          <DatePicker
            label="Select date for your order"
            value={selectedDate}
            onChange={setSelectedDate}
            min={minDate()}
            id="future-booking-date"
          />

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href={selectedDate ? `/place-order?future=1&date=${selectedDate}` : "/place-order?future=1"}
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 px-6 py-3 font-bold text-black transition-all hover:opacity-90 active:scale-[0.98]"
            >
              Continue to place order
            </Link>
            <Link
              href="/place-order"
              className="inline-flex items-center justify-center rounded-xl border border-border-color bg-background px-6 py-3 font-medium text-foreground transition-colors hover:bg-secondary-bg"
            >
              Order Now instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
