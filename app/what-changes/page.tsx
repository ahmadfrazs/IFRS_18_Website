// WHAT CHANGES PAGE: the five main changes from IAS 1 to IFRS 18.
// Each change is one entry in the CHANGES list below. To edit the wording,
// change the text inside the quotation marks.

import SourceLink from "@/components/SourceLink";
import { SOURCES } from "@/lib/sources";

const CHANGES = [
  {
    title: "1. Five categories in the statement of profit or loss",
    text: [
      "Income and expenses must be classified into operating, investing and financing categories, plus income taxes and discontinued operations.",
      "Operating is the default category: it holds everything not classified elsewhere, including volatile or unusual items. Companies such as banks and insurers classify some investing and financing items as operating because those are their main business activities.",
    ],
    page: "pages 5–8",
  },
  {
    title: "2. Two new required subtotals",
    text: [
      "The statement of profit or loss must show operating profit and profit before financing and income taxes.",
      "These subtotals give every company's profit or loss statement a consistent structure, so performance is easier to compare. They do not change how profit is measured.",
    ],
    page: "pages 4–5",
  },
  {
    title: "3. Disclosure of management-defined performance measures (MPMs)",
    text: [
      "MPMs are subtotals of income and expenses, such as 'adjusted profit', that a company uses in public communications outside the financial statements to show management's view of its performance.",
      "They must be explained in a single note, including a reconciliation to the most directly comparable IFRS subtotal with the tax and non-controlling interest effect of each reconciling item.",
    ],
    page: "pages 9–11",
  },
  {
    title: "4. Better grouping of information and presentation of expenses",
    text: [
      "New principles decide whether items belong in the primary statements or in the notes, and how much detail to give. Items are grouped by shared characteristics, with more information about items labelled 'other'.",
      "Operating expenses are presented by nature, by function, or a mix of both. Companies presenting by function must disclose in the notes the depreciation, amortisation, employee benefits, impairment losses and inventory write-downs in each line.",
    ],
    page: "page 13",
  },
  {
    title: "5. Limited changes to the statement of cash flows",
    text: [
      "Under the indirect method, cash flows from operating activities must start from the operating profit subtotal.",
      "For most companies, interest and dividends paid are generally classified as financing cash flows, and interest and dividends received as investing cash flows. The previous choices are removed.",
    ],
    page: "page 14",
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="lead">
        IFRS 18 affects the whole set of financial statements, but the biggest changes are in the statement of
        profit or loss and the notes. Here are the five main changes.
      </p>

      <ol className="change-list">
        {CHANGES.map((change) => (
          <li key={change.title} className="card">
            <h2>{change.title}</h2>
            {change.text.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
            <SourceLink source={SOURCES.projectSummary} detail={change.page} />
          </li>
        ))}
      </ol>

      <div className="note">
        <p>
          <strong>What stays the same:</strong> the general requirements for financial statements carried forward
          from IAS 1, and disclosures such as material accounting policies, sources of estimation uncertainty,
          capital management and debt covenants.
        </p>
        <SourceLink source={SOURCES.onePage} />
      </div>
    </>
  );
}
