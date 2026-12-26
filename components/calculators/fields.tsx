import type { ReactNode } from "react";

const inputClasses = "w-full border border-border bg-paper px-3 py-2";

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8 border border-border bg-paper-light p-5 shadow-panel">
      <h2 className="font-serif text-2xl text-green-dark">{title}</h2>
      {children}
    </section>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  step = "0.5",
  hint
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  step?: string;
  hint?: string;
}) {
  return (
    <label className="block text-sm text-ink">
      <span className="mb-2 block font-semibold text-green-dark">{label}</span>
      <input
        type="number"
        min="0"
        step={step}
        inputMode="decimal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={inputClasses}
      />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <label className="block text-sm text-ink">
      <span className="mb-2 block font-semibold text-green-dark">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className={inputClasses}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** A row of buttons where one is selected. */
export function Choice<T extends string>({
  label,
  value,
  onChange,
  options
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: Array<{ value: T; label: string }>;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`border px-3 py-2 text-sm font-semibold ${
            option.value === value
              ? "border-green-dark bg-green-dark text-paper-light"
              : "border-border bg-paper text-ink hover:border-green-dark"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Label and value pairs, with the most useful one first. */
export function ResultList({ rows }: { rows: Array<{ label: string; value: string }> }) {
  return (
    <dl className="mt-4 text-[15px]">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex flex-wrap justify-between gap-x-4 border-b border-border py-2 last:border-b-0"
        >
          <dt className="text-muted">{row.label}</dt>
          <dd className="font-semibold text-green-dark">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function EmptyResult({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-7 text-muted">{children}</p>;
}

/** Rounds for display: more detail for small numbers, and no trailing zeros. */
export function show(value: number, digits = value < 10 ? 1 : 0) {
  return value.toLocaleString("en-US", { maximumFractionDigits: digits });
}
