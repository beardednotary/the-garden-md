"use client";

import Link from "next/link";
import { useState } from "react";
import { Panel } from "@/components/calculators/fields";
import { seedStartingCrops } from "@/data/seedStartingCrops";
import { indoorSowing, type WeekSpan } from "@/lib/gardenMath";

function dateFor(frostDate: Date, weeks: number) {
  const date = new Date(frostDate);
  date.setDate(date.getDate() + weeks * 7);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function weekCount(weeks: number) {
  return `${weeks} week${weeks === 1 ? "" : "s"}`;
}

function describeWeeks({ from, to }: WeekSpan) {
  if (from === to) {
    return from === 0 ? "On your last frost date" : `${weekCount(Math.abs(from))} ${from < 0 ? "before" : "after"}`;
  }
  if (from < 0 && to > 0) {
    return `${weekCount(-from)} before to ${weekCount(to)} after`;
  }
  if (from === 0) {
    return `Up to ${weekCount(to)} after`;
  }
  if (to === 0) {
    return `Up to ${weekCount(-from)} before`;
  }
  return from < 0 ? `${-to} to ${weekCount(-from)} before` : `${from} to ${weekCount(to)} after`;
}

function describeDates(frostDate: Date, { from, to }: WeekSpan, openEnded: boolean) {
  const start = dateFor(frostDate, from);
  if (from === to) {
    return openEnded ? `From ${start}` : start;
  }
  return `${start} to ${dateFor(frostDate, to)}`;
}

// The first job of the season comes first.
const rows = seedStartingCrops
  .map((crop) => ({ crop, sow: crop.weeksIndoors ? indoorSowing(crop.weeksIndoors, crop.plantOut) : null }))
  .sort((a, b) => (a.sow ?? a.crop.plantOut).from - (b.sow ?? b.crop.plantOut).from);

export function SeedStartingCalculator() {
  const [frostDateInput, setFrostDateInput] = useState("");

  const parsed = frostDateInput ? new Date(`${frostDateInput}T00:00:00`) : null;
  const frostDate = parsed && !Number.isNaN(parsed.getTime()) ? parsed : null;
  const describe = (span: WeekSpan, openEnded: boolean) =>
    frostDate ? describeDates(frostDate, span, openEnded) : describeWeeks(span);

  return (
    <>
      <Panel title="Your last spring frost date">
        <label className="mt-4 block text-sm text-ink">
          <span className="mb-2 block font-semibold text-green-dark">Date</span>
          <input
            type="date"
            value={frostDateInput}
            onChange={(event) => setFrostDateInput(event.target.value)}
            className="w-full max-w-xs border border-border bg-paper px-3 py-2"
          />
        </label>
        <p className="mt-3 text-sm text-muted">
          Not sure?{" "}
          <Link href="#find-your-frost-date" className="underline underline-offset-4">
            Find your last frost date
          </Link>
          .
        </p>
      </Panel>

      <Panel title="When to plant each crop">
        <p className="mt-3 text-[15px] leading-7 text-muted" aria-live="polite">
          {frostDate
            ? `Dates for a last frost around ${dateFor(frostDate, 0)}, in the order you'll start them.`
            : "Weeks are counted from your last frost date. Enter it above to turn them into dates."}
        </p>
        <table className="mt-4 w-full border-collapse text-[15px]">
          <thead>
            <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-[0.1em] text-green-dark">
              <th scope="col" className="w-1/3 py-2 pr-3">Crop</th>
              <th scope="col" className="w-1/3 py-2 pr-3">Start indoors</th>
              <th scope="col" className="w-1/3 py-2">Plant outside</th>
            </tr>
          </thead>
          {rows.map(({ crop, sow }) => (
            <tbody key={crop.slug} className="border-b border-border align-top last:border-0">
              <tr>
                <th scope="row" className="pr-3 pt-3 text-left font-semibold text-green-dark">
                  {crop.plantSlug ? (
                    <Link href={`/plants#${crop.plantSlug}`} className="underline-offset-4 hover:underline">
                      {crop.name}
                    </Link>
                  ) : (
                    crop.name
                  )}
                </th>
                <td className="pr-3 pt-3">{sow ? describe(sow, false) : "Not needed"}</td>
                <td className="pt-3">{describe(crop.plantOut, true)}</td>
              </tr>
              <tr>
                <td colSpan={3} className="pb-3 pt-1 text-sm text-muted">
                  {crop.method}. {crop.notes}
                </td>
              </tr>
            </tbody>
          ))}
        </table>
      </Panel>
    </>
  );
}
