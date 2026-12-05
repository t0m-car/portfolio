"use client";

import { useEffect, useState } from "react";

function LiegeClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Brussels",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  return (
    <span className="live-text mono">
      <span className="pulse" />
      <span>
        <strong>{now ? fmt.format(now) : "--:--:--"}</strong> · Liège, BE
      </span>
    </span>
  );
}

const ClockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export function LiveStatus() {
  return (
    <div className="live">
      <span className="live-ico">
        <ClockIcon />
      </span>
      <LiegeClock />
    </div>
  );
}
