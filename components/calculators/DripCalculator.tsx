"use client";

import { useState } from "react";
import { EmptyResult, NumberField, Panel, ResultList, SelectField, show } from "@/components/calculators/fields";
import { planDrip, positive } from "@/lib/gardenMath";

/** Limits for one run of tubing, from Drip Depot's buying guide. */
const QUARTER_INCH = { feet: 30, gallonsPerHour: 30 };
const HALF_INCH = { feet: 200, gallonsPerHour: 200 };

export function DripCalculator() {
  const [bedLength, setBedLength] = useState("8");
  const [bedWidth, setBedWidth] = useState("4");
  const [beds, setBeds] = useState("1");
  const [lines, setLines] = useState("3");
  const [spacing, setSpacing] = useState("12");
  const [flow, setFlow] = useState("0.5");
  const [inches, setInches] = useState("1");
  const [days, setDays] = useState("3");

  const l = positive(bedLength);
  const w = positive(bedWidth);
  const n = positive(beds);
  const perBed = positive(lines);
  const depth = positive(inches);
  const plan =
    l && w && n && perBed && depth
      ? planDrip({
          bedLength: l,
          bedWidth: w,
          beds: n,
          linesPerBed: perBed,
          emitterSpacing: parseFloat(spacing),
          emitterFlow: parseFloat(flow),
          inchesPerWeek: depth,
          daysPerWeek: parseFloat(days)
        })
      : null;
  const needsHalfInch =
    plan && l && (l > QUARTER_INCH.feet || plan.gallonsPerLine > QUARTER_INCH.gallonsPerHour);
  const needsZones = plan && plan.gallonsPerHour > HALF_INCH.gallonsPerHour;

  return (
    <>
      <Panel title="Your beds">
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          <NumberField label="Bed length (feet)" value={bedLength} onChange={setBedLength} step="any" />
          <NumberField label="Bed width (feet)" value={bedWidth} onChange={setBedWidth} step="any" />
          <NumberField label="Number of beds" value={beds} onChange={setBeds} step="1" />
          <NumberField label="Drip lines per bed" value={lines} onChange={setLines} step="1" />
          <SelectField
            label="Emitter spacing"
            value={spacing}
            onChange={setSpacing}
            options={["6", "8", "9", "12", "18", "24"].map((value) => ({ value, label: `${value} inches` }))}
          />
          <SelectField
            label="Emitter flow"
            value={flow}
            onChange={setFlow}
            options={["0.5", "1", "2", "4"].map((value) => ({ value, label: `${value} gallon${value === "1" ? "" : "s"} an hour` }))}
          />
          <NumberField label="Water per week (inches)" value={inches} onChange={setInches} step="any" />
          <SelectField
            label="Watering days"
            value={days}
            onChange={setDays}
            options={["1", "2", "3", "4", "7"].map((value) => ({
              value,
              label: value === "7" ? "Every day" : `${value} a week`
            }))}
          />
        </div>
      </Panel>

      <Panel title="Your plan">
        {plan ? (
          <>
            <p className="mt-3 text-lg leading-8" aria-live="polite">
              Buy about <strong>{show(plan.tubingFeet, 0)} feet</strong> of drip line and run it for about{" "}
              <strong>{show(plan.minutesPerSession, 0)} minutes</strong> on each watering day.
            </p>
            <ResultList
              rows={[
                { label: "Emitters", value: show(plan.emitters, 0) },
                { label: "Water used per week", value: `${show(plan.gallonsPerWeek, 0)} gallons` },
                { label: "Total run time per week", value: `${show(plan.minutesPerWeek, 0)} minutes` },
                { label: "Flow when it's running", value: `${show(plan.gallonsPerHour, 1)} gallons an hour` }
              ]}
            />
            <p className="mt-3 text-[15px] leading-7">
              {needsHalfInch
                ? "Each line is too long, or needs too much water, for ¼-inch tubing. Use ½-inch drip line."
                : "Each line is short enough for ¼-inch drip line, fed from a ½-inch main line."}
              {needsZones && " The whole system needs more water than one ½-inch line can carry, so split it into zones."}
            </p>
            <p className="mt-2 text-sm text-muted">
              The length includes 10% extra for bends, but not the main line from your spigot. Subtract rain from the
              weekly water. If water runs off or drains out, use shorter runs on more days.
            </p>
          </>
        ) : (
          <EmptyResult>Enter your bed measurements above to see a plan.</EmptyResult>
        )}
      </Panel>
    </>
  );
}
