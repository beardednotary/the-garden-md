"use client";

import { useState } from "react";
import { Choice, EmptyResult, NumberField, Panel, ResultList, show } from "@/components/calculators/fields";
import { pottingMixBags, vegetablePotSizes } from "@/data/containerSizes";
import {
  bagsNeeded,
  DRY_QUARTS_PER_CUBIC_FOOT,
  GALLONS_PER_CUBIC_FOOT,
  INCHES_PER_CM,
  LITERS_PER_CUBIC_FOOT,
  positive,
  roundPotVolume
} from "@/lib/gardenMath";

type Units = "inches" | "cm";

function convert(value: string, factor: number) {
  const parsed = positive(value);
  return parsed ? String(Math.round(parsed * factor * 10) / 10) : value;
}

export function ContainerCalculator() {
  const [units, setUnits] = useState<Units>("inches");
  const [shape, setShape] = useState<"round" | "rectangular">("round");
  const [top, setTop] = useState("12");
  const [bottom, setBottom] = useState("9");
  const [length, setLength] = useState("24");
  const [width, setWidth] = useState("8");
  const [depth, setDepth] = useState("11");
  const [count, setCount] = useState("1");

  const changeUnits = (next: Units) => {
    if (next === units) {
      return;
    }
    const factor = next === "cm" ? 1 / INCHES_PER_CM : INCHES_PER_CM;
    setTop(convert(top, factor));
    setBottom(convert(bottom, factor));
    setLength(convert(length, factor));
    setWidth(convert(width, factor));
    setDepth(convert(depth, factor));
    setUnits(next);
  };

  const toInches = units === "cm" ? INCHES_PER_CM : 1;
  const d = positive(depth);
  const n = positive(count);
  const t = positive(top);
  const l = positive(length);
  const w = positive(width);

  let each: number | null = null;
  if (shape === "round" && t && d) {
    each = roundPotVolume(t * toInches, (positive(bottom) ?? t) * toInches, d * toInches);
  } else if (shape === "rectangular" && l && w && d) {
    each = (l * w * d * toInches ** 3) / 1728;
  }

  const total = each && n ? each * n : null;
  const gallonsEach = each ? each * GALLONS_PER_CUBIC_FOOT : 0;
  const fits = vegetablePotSizes.filter((entry) => entry.gallons <= gallonsEach + 0.05);

  return (
    <>
      <Panel title="Your pot">
        <div className="mt-4 flex flex-wrap justify-between gap-3">
          <Choice
            label="Pot shape"
            value={shape}
            onChange={setShape}
            options={[
              { value: "round", label: "Round" },
              { value: "rectangular", label: "Square or rectangular" }
            ]}
          />
          <Choice
            label="Units"
            value={units}
            onChange={changeUnits}
            options={[
              { value: "inches", label: "Inches" },
              { value: "cm", label: "cm" }
            ]}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {shape === "round" ? (
            <>
              <NumberField label={`Width at top (${units})`} value={top} onChange={setTop} step="any" />
              <NumberField
                label={`Width at base (${units})`}
                value={bottom}
                onChange={setBottom}
                step="any"
                hint="Leave blank if the sides are straight"
              />
            </>
          ) : (
            <>
              <NumberField label={`Length (${units})`} value={length} onChange={setLength} step="any" />
              <NumberField label={`Width (${units})`} value={width} onChange={setWidth} step="any" />
            </>
          )}
          <NumberField
            label={`Soil depth (${units})`}
            value={depth}
            onChange={setDepth}
            step="any"
            hint="Stop about an inch below the rim"
          />
          <NumberField label="How many pots" value={count} onChange={setCount} step="1" />
        </div>
      </Panel>

      <Panel title="What it holds">
        {each && total && n ? (
          <>
            <p className="mt-3 text-lg leading-8" aria-live="polite">
              {n === 1 ? "This pot holds" : "Each pot holds"} about{" "}
              <strong>{show(each * LITERS_PER_CUBIC_FOOT, 1)} liters</strong>, or{" "}
              <strong>{show(gallonsEach, 1)} gallons</strong>.
            </p>
            <ResultList
              rows={[
                {
                  label: n === 1 ? "Potting mix to buy" : `Potting mix for ${show(n)} pots`,
                  value: `${show(total * DRY_QUARTS_PER_CUBIC_FOOT, 1)} quarts (${show(total, 2)} cu ft, ${show(
                    total * LITERS_PER_CUBIC_FOOT,
                    1
                  )} L)`
                },
                ...pottingMixBags.map((size) => ({
                  label: `${size} quart bags`,
                  value: show(bagsNeeded(total * DRY_QUARTS_PER_CUBIC_FOOT, size))
                }))
              ]}
            />
            <p className="mt-3 text-[15px] leading-7">
              {fits.length > 0 ? (
                <>
                  <strong>Big enough for:</strong> {fits.map((entry) => entry.name.toLowerCase().replace("swiss", "Swiss")).join(", ")}.
                </>
              ) : (
                "This is too small for most vegetables. Try it for a houseplant or a small herb."
              )}
            </p>
          </>
        ) : (
          <EmptyResult>Enter your pot&apos;s measurements above to see what it holds.</EmptyResult>
        )}
      </Panel>
    </>
  );
}
