"use client";
// "use client" means this page runs in the visitor's browser, so it can react
// when they pick a month. Nothing is sent anywhere.

// YOUR DATES PAGE: pick your financial year-end month and see
// (1) your first IFRS 18 year and (2) the comparative year you must restate.
//
// The rule (IFRS Foundation): IFRS 18 applies to annual periods beginning on
// or after 1 January 2027, and the prior year's comparatives are restated.
// This page assumes a normal 12-month financial year.

import { useState } from "react";
import SourceLink from "@/components/SourceLink";
import { SOURCES } from "@/lib/sources";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Last day of a month, e.g. lastDay(2028, 2) = 29 (2028 is a leap year).
// Months are numbered 1 (January) to 12 (December).
function lastDay(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

// Writes a date like "1 July 2027".
function formatDate(day: number, month: number, year: number): string {
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

// Works out the first IFRS 18 year and the comparative year for a year-end month.
function workOutYears(yearEndMonth: number) {
  // The financial year starts the month after the year-end month.
  const startMonth = yearEndMonth === 12 ? 1 : yearEndMonth + 1;

  // The first year that STARTS on or after 1 January 2027 always starts in 2027.
  const firstStartYear = 2027;
  // It ends in 2027 for a December year-end, otherwise in 2028.
  const firstEndYear = yearEndMonth === 12 ? 2027 : 2028;

  return {
    first: {
      from: formatDate(1, startMonth, firstStartYear),
      to: formatDate(lastDay(firstEndYear, yearEndMonth), yearEndMonth, firstEndYear),
    },
    comparative: {
      from: formatDate(1, startMonth, firstStartYear - 1),
      to: formatDate(lastDay(firstEndYear - 1, yearEndMonth), yearEndMonth, firstEndYear - 1),
    },
  };
}

export default function YourDatesPage() {
  // June is the default because many companies in Pakistan use a 30 June year-end.
  const [yearEndMonth, setYearEndMonth] = useState(6);
  const years = workOutYears(yearEndMonth);

  return (
    <>
      <h1>Your dates</h1>
      <p className="lead">
        Pick the month your financial year ends. The page shows your first IFRS 18 year and the comparative
        year you will need to restate.
      </p>

      <label htmlFor="year-end">
        My financial year ends in:
        <select
          id="year-end"
          value={yearEndMonth}
          onChange={(event) => setYearEndMonth(Number(event.target.value))}
        >
          {MONTHS.map((name, index) => (
            <option key={name} value={index + 1}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <div className="card-grid" style={{ marginTop: "1.25rem" }}>
        <section className="card" aria-live="polite">
          <h2>Your first IFRS 18 year</h2>
          <p className="date-result" data-testid="first-year">
            {years.first.from} to {years.first.to}
          </p>
          <p>The first annual period beginning on or after 1 January 2027.</p>
        </section>

        <section className="card" aria-live="polite">
          <h2>Comparative year to restate</h2>
          <p className="date-result" data-testid="comparative-year">
            {years.comparative.from} to {years.comparative.to}
          </p>
          <p>The prior year, shown again on the IFRS 18 basis (applied retrospectively under IAS 8).</p>
        </section>
      </div>

      <div className="note">
        <p>
          <strong>Also remember:</strong> the new requirements apply to your interim financial statements in your
          first IFRS 18 year. You may also choose to apply IFRS 18 earlier than these dates.
        </p>
        <p>This page assumes a 12-month financial year.</p>
      </div>

      <SourceLink source={SOURCES.standardPage} />
      <SourceLink source={SOURCES.projectSummary} detail="page 15" />
    </>
  );
}
