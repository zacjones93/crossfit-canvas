"use client";

import { useState } from "react";

const levels = ["RX", "Intermediate", "Scaled"] as const;
type Level = (typeof levels)[number];

const pairs = [
  ["RX", "Fri–Sun", 399],
  ["Intermediate", "Fri–Sat", 299],
  ["Scaled", "Sat–Sun", 299],
  ["Masters 75+ RX", "Fri–Sun", 399],
  ["Masters 75+ Intermediate", "Fri–Sat", 299],
] as const;
const fours = [
  ["RX", "Fri–Sun", 599],
  ["Intermediate", "Fri–Sat", 499],
] as const;

const barbell = [
  ["Deadlift", "5–10", "315/205", "225/155", "185/125"],
  ["Back squat", "5–8", "275/185", "185/125", "135/85"],
  ["Front squat", "5–8", "225/155", "135/95", "115/75"],
  ["Overhead squat", "5–8", "135/95", "95/65", "65/45"],
  ["Clean", "3–5", "225/155", "135/85", "115/75"],
  ["Clean & jerk", "3–5", "185/125", "135/85", "95/65"],
  ["Snatch", "3–5", "155/105", "135/85", "75/55"],
  ["Thruster", "5–10", "135/95", "95/65", "75/55"],
  ["Shoulder-to-overhead", "5–8", "185/125", "115/75", "95/65"],
];
const skills: Record<Level, string[][]> = {
  RX: [
    ["Pull-ups", "15–20"],
    ["Chest-to-bar", "10–15"],
    ["Toes-to-bar", "15–20"],
    ["Bar muscle-ups", "5–10"],
    ["Ring muscle-ups", "3–5"],
    ["Kipping handstand push-ups", "10–15"],
    ["Strict handstand push-ups", "3–5"],
    ["Handstand walk", "25–50 ft"],
    ["Double-unders", "50–75"],
    ["Pistol squats", "20 alternating"],
    ["Rope climbs (no legless climbs)", "3–5"],
  ],
  Intermediate: [
    ["Pull-ups", "5–10"],
    ["Toes-to-bar", "5–8"],
    ["Double-unders", "15–30"],
    ["Rope climbs", "1–2"],
    ["Wall walks", "1–3"],
  ],
  Scaled: [
    ["Ring rows", "8–12"],
    ["Hanging knee raises", "5–10"],
    ["Single-unders", "30–50"],
    ["Burpees", "10–15"],
    ["Box step-overs", "24/20 in"],
  ],
};
const equipment = [
  ["Dumbbells", "70/50 lb", "50/35 lb", "35/20 lb"],
  ["Kettlebells", "70/53 lb × 15–20", "53/35 lb", "35/26 lb"],
  ["Wall balls", "30/20 lb", "20/14 lb", "14/10 lb"],
  ["Sandbags", "175/125 lb", "125/100 lb", "100/75 lb"],
  ["Box jumps", "30/24 in × 15–20", "24/20 in", "24/20 in"],
];

function Benchmarks({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <table className="w-full text-left tabular-nums">
      <caption className="bg-neutral-900 px-4 py-2 text-left font-heading text-2xl tracking-wide text-white">
        {title}
      </caption>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label} className="border-b border-black/20">
            <th scope="row" className="py-2 pr-2 font-normal">
              {label}
            </th>
            <td className="whitespace-nowrap py-2 text-right font-semibold">
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function AthleteGuide() {
  const [level, setLevel] = useState<Level>("RX");
  const column = levels.indexOf(level);
  return (
    <>
      <section
        id="divisions"
        className="mx-auto max-w-6xl scroll-mt-16 px-5 py-16 md:py-24"
      >
        <h2>Find your division</h2>
        <p className="mb-9 mt-4 text-neutral-300">
          Teams of two or four compete across 17 divisions. Each division has 12
          spots. No online qualifier.
        </p>
        <div className="grid gap-10 lg:grid-cols-2">
          {[pairs, fours].map((group) => (
            <div key={group.length}>
              <h3 className="font-heading text-4xl text-amber-400">
                {group === pairs ? "Teams of 2" : "Co-ed teams of 4"}
              </h3>
              <p className="mb-5">
                {group === pairs
                  ? "Men’s, women’s and co-ed pairs at every level"
                  : "Two men and two women (MMFF)"}
              </p>
              <table className="w-full text-left tabular-nums">
                <thead className="text-xs uppercase tracking-widest text-neutral-400">
                  <tr>
                    <th>Level</th>
                    <th>Days</th>
                    <th className="text-right">Per team</th>
                  </tr>
                </thead>
                <tbody>
                  {group.map(([name, days, price]) => (
                    <tr key={name} className="border-b border-white/20">
                      <th className="w-1/2 py-4 pr-2" scope="row">
                        {name === "RX" ||
                        name === "Intermediate" ||
                        name === "Scaled" ? (
                          <a
                            href="#guidelines"
                            onClick={() => setLevel(name)}
                            className="underline decoration-amber-400 underline-offset-4 hover:text-amber-400"
                          >
                            {name}
                          </a>
                        ) : (
                          name
                        )}
                      </th>
                      <td className="whitespace-nowrap">{days}</td>
                      <td className="text-right font-bold">${price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {group === pairs ? (
                <p className="mt-5 text-neutral-300">
                  Masters partners must each be at least 35 and have a combined
                  age of 75 or older.
                </p>
              ) : (
                <p className="mt-5 text-neutral-300">
                  Four-person teams are new to the Classic.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
      <section
        id="guidelines"
        className="scroll-mt-16 bg-[#f6f3ea] text-neutral-950"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h2>Athlete guidelines</h2>
          <p className="mt-4 max-w-2xl">
            Compare these suggested benchmarks with what each teammate can do.
            They aren’t qualification requirements or confirmed workout
            standards.
          </p>
          <div
            role="group"
            aria-label="Athlete level"
            className="my-6 flex gap-6 border-b border-black/30 sm:gap-10"
          >
            {levels.map((item) => (
              <button
                key={item}
                aria-pressed={item === level}
                onClick={() => setLevel(item)}
                className="cursor-pointer border-b-4 border-transparent py-2 font-heading text-xl tracking-wide hover:border-black/25 aria-pressed:border-amber-500 sm:text-3xl"
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mb-5">Men’s / women’s weights in pounds × reps.</p>
          <div
            className="grid items-start gap-8 text-sm sm:text-base md:grid-cols-2"
            aria-label={level}
            role="region"
          >
            <div className="grid gap-8">
              <Benchmarks
                title="Barbell working weights"
                rows={barbell.map(([name, reps, ...weights]) => [
                  name,
                  weights[column] + " × " + reps,
                ])}
              />
              <Benchmarks
                title="Other equipment"
                rows={equipment.map(([name, ...values]) => [
                  column === 2 && name === "Box jumps"
                    ? "Box step-overs"
                    : name,
                  values[column],
                ])}
              />
            </div>
            <Benchmarks title="Gymnastics & skills" rows={skills[level]} />
          </div>
        </div>
      </section>
    </>
  );
}
