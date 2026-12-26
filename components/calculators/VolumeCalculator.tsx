"use client";

import { useState } from "react";
import { Choice, EmptyResult, NumberField, Panel, ResultList, SelectField, show } from "@/components/calculators/fields";
import { soilMixes } from "@/data/soilMixes";
import {
  bagsNeeded,
  circleArea,
  CUBIC_FEET_PER_YARD,
  FEET_PER_METER,
  GALLONS_PER_CUBIC_FOOT,
  INCHES_PER_CM,
  layerVolume,
  LITERS_PER_CUBIC_FOOT,
  positive
} from "@/lib/gardenMath";
import type { VolumeCalculatorConfig } from "@/lib/types";

type Units = "us" | "metric";
type Shape = "rectangle" | "circle" | "area";

const LITER_BAG = 50;

function convert(value: string, factor: number) {
  const parsed = positive(value);
  return parsed ? String(Math.round(parsed * factor * 100) / 100) : value;
}

export function VolumeCalculator({ config }: { config: VolumeCalculatorConfig }) {
  const [units, setUnits] = useState<Units>("us");
  const [shape, setShape] = useState<Shape>("rectangle");
  const [length, setLength] = useState(String(config.defaults.length));
  const [width, setWidth] = useState(String(config.defaults.width));
  const [diameter, setDiameter] = useState("4");
  const [knownArea, setKnownArea] = useState(String(config.defaults.length * config.defaults.width));
  const [depth, setDepth] = useState(String(config.defaults.depth));
  const [count, setCount] = useState("1");

  const metric = units === "metric";
  const longUnit = metric ? "meters" : "feet";
  const shortUnit = metric ? "cm" : "inches";
  const toFeet = metric ? FEET_PER_METER : 1;
  const toInches = metric ? INCHES_PER_CM : 1;

  const changeUnits = (next: Units) => {
    if (next === units) {
      return;
    }
    const long = next === "metric" ? 1 / FEET_PER_METER : FEET_PER_METER;
    setLength(convert(length, long));
    setWidth(convert(width, long));
    setDiameter(convert(diameter, long));
    setKnownArea(convert(knownArea, long * long));
    setDepth(convert(depth, next === "metric" ? 1 / INCHES_PER_CM : INCHES_PER_CM));
    setUnits(next);
  };

  const l = positive(length);
  const w = positive(width);
  const across = positive(diameter);
  const typedArea = positive(knownArea);
  const d = positive(depth);
  const n = positive(count);

  let area: number | null = null;
  if (shape === "rectangle" && l && w) {
    area = l * w * toFeet ** 2;
  } else if (shape === "circle" && across) {
    area = circleArea(across * toFeet);
  } else if (shape === "area" && typedArea) {
    area = typedArea * toFeet ** 2;
  }

  const totalArea = area && n ? area * n : null;
  const cubicFeet = totalArea && d ? layerVolume(totalArea, d * toInches) : null;

  return (
    <>
      <Panel title={config.inputTitle}>
        <div className="mt-4 flex flex-wrap justify-between gap-3">
          <Choice
            label="Shape"
            value={shape}
            onChange={setShape}
            options={[
              { value: "rectangle", label: "Rectangle" },
              { value: "circle", label: "Circle" },
              { value: "area", label: "I know the area" }
            ]}
          />
          <Choice
            label="Units"
            value={units}
            onChange={changeUnits}
            options={[
              { value: "us", label: "Feet" },
              { value: "metric", label: "Meters" }
            ]}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {shape === "rectangle" && (
            <>
              <NumberField label={`Length (${longUnit})`} value={length} onChange={setLength} step="any" />
              <NumberField label={`Width (${longUnit})`} value={width} onChange={setWidth} step="any" />
            </>
          )}
          {shape === "circle" && (
            <NumberField label={`Width across (${longUnit})`} value={diameter} onChange={setDiameter} step="any" />
          )}
          {shape === "area" && (
            <NumberField label={`Area (square ${longUnit})`} value={knownArea} onChange={setKnownArea} step="any" />
          )}
          <NumberField label={`Depth (${shortUnit})`} value={depth} onChange={setDepth} step="any" />
          <NumberField label="How many beds" value={count} onChange={setCount} step="1" />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">{config.presetLabel}</span>
          {config.depthPresets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setDepth(String(metric ? Math.round(preset.inches / INCHES_PER_CM) : preset.inches))}
              className="border border-border bg-paper px-3 py-1.5 text-ink hover:border-green-dark"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </Panel>

      <Panel title="What you need">
        {cubicFeet && totalArea ? (
          <>
            <p className="mt-3 text-lg leading-8" aria-live="polite">
              About <strong>{show(cubicFeet)} cubic feet</strong> of {config.material}, or{" "}
              <strong>{show(cubicFeet / CUBIC_FEET_PER_YARD, 2)} cubic yards</strong>.
            </p>
            <ResultList
              rows={[
                ...config.bagSizes.map((size) => ({
                  label: `${size} cubic foot bags`,
                  value: show(bagsNeeded(cubicFeet, size))
                })),
                {
                  label: `${LITER_BAG} liter bags`,
                  value: show(bagsNeeded(cubicFeet * LITERS_PER_CUBIC_FOOT, LITER_BAG))
                },
                { label: "Liters", value: show(cubicFeet * LITERS_PER_CUBIC_FOOT, 0) },
                {
                  label: "Area covered",
                  value: metric
                    ? `${show(totalArea / FEET_PER_METER ** 2, 1)} square meters`
                    : `${show(totalArea, 1)} square feet`
                }
              ]}
            />
          </>
        ) : (
          <EmptyResult>Enter your measurements above to see how much to buy.</EmptyResult>
        )}
      </Panel>

      {config.showSoilMixes && cubicFeet && <SoilMixPlanner cubicFeet={cubicFeet} />}
      {cubicFeet && <PriceComparison cubicFeet={cubicFeet} bagSizes={config.bagSizes} />}
    </>
  );
}

function SoilMixPlanner({ cubicFeet }: { cubicFeet: number }) {
  const [slug, setSlug] = useState(soilMixes[0].slug);
  const mix = soilMixes.find((entry) => entry.slug === slug) ?? soilMixes[0];

  return (
    <Panel title="Split it into a soil mix">
      <div className="mt-4">
        <Choice
          label="Soil mix"
          value={slug}
          onChange={setSlug}
          options={soilMixes.map((entry) => ({ value: entry.slug, label: entry.name }))}
        />
      </div>
      <p className="mt-3 text-[15px] leading-7">{mix.bestFor}</p>
      <ul className="mt-2 text-[15px]">
        {mix.parts.map((part) => {
          const amount = cubicFeet * part.share;
          const packs =
            part.pack === "cubic yards"
              ? `${show(amount / part.packCubicFeet, 2)} cubic yards`
              : `${show(bagsNeeded(amount, part.packCubicFeet))} × ${part.pack}`;
          return (
            <li key={part.name} className="border-b border-border py-3 last:border-b-0">
              <strong className="text-green-dark">{part.name}:</strong> {show(amount, 1)} cubic feet
              <span className="block text-sm text-muted">
                {packs}, or {show((amount * GALLONS_PER_CUBIC_FOOT) / 5, 0)} five-gallon buckets
              </span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function PriceComparison({ cubicFeet, bagSizes }: { cubicFeet: number; bagSizes: number[] }) {
  const [bagSize, setBagSize] = useState(String(bagSizes[0]));
  const [bagPrice, setBagPrice] = useState("");
  const [yardPrice, setYardPrice] = useState("");
  const [delivery, setDelivery] = useState("");

  const perBag = positive(bagPrice);
  const perYard = positive(yardPrice);
  const bagTotal = perBag && perBag * bagsNeeded(cubicFeet, parseFloat(bagSize));
  const bulkTotal = perYard && (perYard * cubicFeet) / CUBIC_FEET_PER_YARD + (positive(delivery) ?? 0);
  const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });

  return (
    <Panel title="Bags or bulk: which is cheaper?">
      <p className="mt-3 text-[15px] leading-7 text-muted">Enter prices from your local store and landscape yard.</p>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        <SelectField
          label="Bag size"
          value={bagSize}
          onChange={setBagSize}
          options={bagSizes.map((size) => ({ value: String(size), label: `${size} cu ft` }))}
        />
        <NumberField label="Price per bag ($)" value={bagPrice} onChange={setBagPrice} step="0.01" />
        <NumberField label="Bulk, per yard ($)" value={yardPrice} onChange={setYardPrice} step="0.01" />
        <NumberField label="Delivery fee ($)" value={delivery} onChange={setDelivery} step="0.01" />
      </div>
      {(bagTotal || bulkTotal) && (
        <div aria-live="polite">
          <ResultList
            rows={[
              ...(bagTotal ? [{ label: "In bags", value: money(bagTotal) }] : []),
              ...(bulkTotal ? [{ label: "In bulk, delivered", value: money(bulkTotal) }] : [])
            ]}
          />
          {bagTotal && bulkTotal && Math.abs(bagTotal - bulkTotal) >= 0.01 && (
            <p className="mt-3 text-[15px] leading-7">
              <strong>{bagTotal < bulkTotal ? "Bags" : "Bulk"}</strong> would save you about{" "}
              {money(Math.abs(bagTotal - bulkTotal))}. Many yards have a minimum order, so ask first.
            </p>
          )}
        </div>
      )}
    </Panel>
  );
}
