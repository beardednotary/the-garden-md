/** Volume, watering, and planting math shared by the calculators and the tables beside them. */

export const CUBIC_FEET_PER_YARD = 27;
export const LITERS_PER_CUBIC_FOOT = 28.3168;
export const GALLONS_PER_CUBIC_FOOT = 7.48052;
/** Potting mix is labelled in US dry quarts, which are bigger than liquid quarts (29.92 per cubic foot). */
export const DRY_QUARTS_PER_CUBIC_FOOT = 25.714;
/** Gallons in 1 inch of water over 1 square foot. */
export const GALLONS_PER_SQUARE_FOOT_INCH = 0.623;
export const INCHES_PER_CM = 1 / 2.54;
export const FEET_PER_METER = 3.28084;

/** Reads a typed number. Anything that isn't above zero counts as missing. */
export function positive(value: string) {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function circleArea(diameter: number) {
  return Math.PI * (diameter / 2) ** 2;
}

/** Cubic feet from an area in square feet and a depth in inches. */
export function layerVolume(squareFeet: number, depthInches: number) {
  return (squareFeet * depthInches) / 12;
}

/** Cubic feet in a round pot, in inches. Works for straight or tapered sides. */
export function roundPotVolume(topDiameter: number, bottomDiameter: number, depth: number) {
  const top = topDiameter / 2;
  const bottom = bottomDiameter / 2;
  return ((Math.PI * depth) / 3) * (top ** 2 + top * bottom + bottom ** 2) / 1728;
}

/** Whole bags needed. Being short by 2% of one bag doesn't count, so rounded metric sizes don't add a bag. */
export function bagsNeeded(volume: number, bagSize: number) {
  return Math.max(1, Math.ceil(volume / bagSize - 0.02));
}

export type DripInput = {
  bedLength: number;
  bedWidth: number;
  beds: number;
  linesPerBed: number;
  emitterSpacing: number;
  emitterFlow: number;
  inchesPerWeek: number;
  daysPerWeek: number;
};

export function planDrip(input: DripInput) {
  const lineFeet = input.bedLength * input.beds * input.linesPerBed;
  const emittersPerLine = Math.max(1, Math.round((input.bedLength * 12) / input.emitterSpacing));
  const emitters = emittersPerLine * input.beds * input.linesPerBed;
  const gallonsPerHour = emitters * input.emitterFlow;
  const gallonsPerWeek =
    input.bedLength * input.bedWidth * input.beds * input.inchesPerWeek * GALLONS_PER_SQUARE_FOOT_INCH;
  const minutesPerWeek = (gallonsPerWeek / gallonsPerHour) * 60;
  return {
    /** Includes 10% extra for bends and connections. */
    tubingFeet: lineFeet * 1.1,
    emitters,
    gallonsPerHour,
    gallonsPerLine: emittersPerLine * input.emitterFlow,
    gallonsPerWeek,
    minutesPerWeek,
    minutesPerSession: minutesPerWeek / input.daysPerWeek
  };
}

/** A span of weeks measured from the last spring frost. Negative means before it. */
export type WeekSpan = { from: number; to: number };

/**
 * When to sow indoors, in weeks from the last frost. Extension tables give the weeks a seedling
 * needs before planting out, so this counts back from the planting-out date and not from the frost.
 */
export function indoorSowing(weeksIndoors: { min: number; max: number }, plantOut: WeekSpan): WeekSpan {
  return { from: plantOut.from - weeksIndoors.max, to: plantOut.to - weeksIndoors.min };
}
