"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type Booking = {
  start: number
  end: number
  status: "Confirmed" | "Pending" | "Cancelled"
}

const OPENS = 9
const CLOSES = 20
const DURATIONS = [1, 2, 3]

const BOOKINGS: Booking[] = [
  { start: 10, end: 12, status: "Confirmed" },
  { start: 14, end: 16, status: "Pending" },
  { start: 17, end: 19, status: "Cancelled" },
]

/** The same rule the StudioSpace API applies before it accepts a booking. */
function findConflict(start: number, end: number) {
  return BOOKINGS.find(
    (booking) =>
      booking.status !== "Cancelled" &&
      booking.start < end &&
      booking.end > start
  )
}

function formatTime(value: number) {
  const hour = Math.floor(value)
  return `${hour % 12 || 12}:${value % 1 ? "30" : "00"} ${hour < 12 ? "AM" : "PM"}`
}

const position = (start: number, end: number) => ({
  left: `${((start - OPENS) / (CLOSES - OPENS)) * 100}%`,
  width: `${((end - start) / (CLOSES - OPENS)) * 100}%`,
})

const STATUS_STYLE: Record<Booking["status"], string> = {
  Confirmed: "bg-foreground/75",
  Pending:
    "border border-foreground/60 bg-[repeating-linear-gradient(-45deg,var(--foreground)_0_1.5px,transparent_1.5px_6px)]",
  Cancelled: "border border-dashed border-foreground/45",
}

export function SlotDemo() {
  const [start, setStart] = React.useState(11)
  const [duration, setDuration] = React.useState(2)
  const id = React.useId()

  const end = start + duration
  const conflict = findConflict(start, end)

  function changeDuration(next: number) {
    setDuration(next)
    setStart((current) => Math.min(current, CLOSES - next))
  }

  return (
    <div className="rounded-card border bg-surface p-5 sm:p-7">
      <h4 className="font-heading text-xl font-semibold tracking-[-0.012em]">
        Try to double-book this studio
      </h4>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
        The hard part of a booking app is two people wanting the same hour. This
        runs the overlap rule from the StudioSpace API on sample bookings.
      </p>

      <div className="mt-6" aria-hidden="true">
        <div className="relative h-11 rounded-lg bg-muted">
          {BOOKINGS.map((booking) => (
            <span
              key={booking.start}
              style={position(booking.start, booking.end)}
              className={cn(
                "absolute inset-y-1 rounded-md transition-shadow duration-200",
                STATUS_STYLE[booking.status],
                conflict === booking &&
                  "ring-2 ring-destructive ring-offset-2 ring-offset-muted"
              )}
            />
          ))}
        </div>
        <div className="relative mt-2 h-11 rounded-lg bg-muted">
          <span
            style={position(start, end)}
            className={cn(
              "absolute inset-y-1 grid place-items-center rounded-md text-sm font-semibold transition-[left,width,background-color] duration-300 ease-out-soft",
              conflict
                ? "bg-destructive text-background"
                : "bg-primary text-primary-foreground"
            )}
          >
            You
          </span>
        </div>
        <div className="mt-1.5 flex justify-between text-[0.8125rem] text-muted-foreground tabular-nums">
          <span>9 AM</span>
          <span>8 PM</span>
        </div>
      </div>

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
        {BOOKINGS.map(({ status }) => (
          <li key={status} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cn("size-3.5 rounded-[4px]", STATUS_STYLE[status])}
            />
            {status}
            {status === "Cancelled" && ", free again"}
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <label
            htmlFor={`${id}-start`}
            className="flex justify-between text-[0.9375rem] font-semibold"
          >
            Start time
            <span className="tabular-nums">{formatTime(start)}</span>
          </label>
          <input
            id={`${id}-start`}
            type="range"
            min={OPENS}
            max={CLOSES - duration}
            step={0.5}
            value={start}
            aria-valuetext={formatTime(start)}
            onChange={(event) => setStart(Number(event.target.value))}
            className="mt-1 h-11 w-full cursor-pointer accent-primary"
          />
        </div>
        <fieldset>
          <legend className="text-[0.9375rem] font-semibold">Length</legend>
          <div className="mt-1 flex rounded-control bg-muted p-1">
            {DURATIONS.map((hours) => (
              <label
                key={hours}
                className="grid min-h-9 min-w-12 flex-1 cursor-pointer place-items-center rounded-lg px-3 text-[0.9375rem] font-medium text-muted-foreground transition-colors duration-200 has-checked:bg-surface has-checked:text-foreground has-checked:shadow-card has-focus-visible:outline-2 has-focus-visible:outline-primary"
              >
                <input
                  type="radio"
                  name={`${id}-duration`}
                  value={hours}
                  checked={duration === hours}
                  onChange={() => changeDuration(hours)}
                  className="sr-only"
                />
                {hours}h
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div
        role="status"
        className={cn(
          "mt-5 rounded-lg px-4 py-3 text-[0.9375rem] leading-snug transition-colors duration-200",
          conflict
            ? "bg-destructive/10 text-destructive"
            : "bg-primary/10 text-primary"
        )}
      >
        <p className="font-semibold">
          {conflict
            ? "Rejected: this time slot is already booked"
            : "Accepted: the slot is yours"}
        </p>
        <p className="mt-0.5 text-foreground/80 sm:min-h-0">
          {conflict
            ? `${formatTime(start)} to ${formatTime(end)} overlaps a ${conflict.status.toLowerCase()} booking.`
            : `${formatTime(start)} to ${formatTime(end)} doesn’t overlap an active booking.`}
        </p>
      </div>
    </div>
  )
}
