// HOME PAGE: what IFRS 18 is, and four key facts.
// To change wording, edit the text between the tags below.

import Link from "next/link";
import SourceLink from "@/components/SourceLink";
import { SOURCES } from "@/lib/sources";

export default function HomePage() {
  return (
    <>
      <h1>Getting ready for IFRS 18</h1>
      <p className="lead">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the new IFRS Accounting Standard
        on how companies present and disclose information in their financial statements, with a focus on the
        statement of profit or loss. It changes how financial performance is presented and disclosed, not how
        it is measured.
      </p>
      <SourceLink source={SOURCES.projectSummary} detail="page 2" />

      <h2>Four key facts</h2>
      <div className="card-grid">
        <section className="card">
          <h3>Issued</h3>
          <p className="fact-value">9 April 2024</p>
          <p>Issued by the International Accounting Standards Board (IASB).</p>
          <SourceLink source={SOURCES.supportingMaterial} />
        </section>

        <section className="card">
          <h3>Effective date</h3>
          <p className="fact-value">Annual reporting periods beginning on or after 1 January 2027</p>
          <p>Earlier application is permitted.</p>
          <SourceLink source={SOURCES.standardPage} />
        </section>

        <section className="card">
          <h3>What it replaces</h3>
          <p className="fact-value">IAS 1 Presentation of Financial Statements</p>
          <p>Requirements in IAS 1 that are unchanged have been moved into IFRS 18 and other Standards.</p>
          <SourceLink source={SOURCES.standardPage} />
          <SourceLink source={SOURCES.projectSummary} detail="page 2" />
        </section>

        <section className="card">
          <h3>How it is applied</h3>
          <p className="fact-value">Retrospectively</p>
          <p>
            Comparative information for the prior year is restated, in accordance with IAS 8. The new
            requirements also apply to interim financial statements in the first year of application.
          </p>
          <SourceLink source={SOURCES.projectSummary} detail="page 15" />
        </section>
      </div>

      <div className="note">
        <p>
          <strong>Next steps:</strong> read <Link href="/what-changes">what changes</Link>, work out{" "}
          <Link href="/your-dates">your dates</Link>, then track your progress on the{" "}
          <Link href="/checklist">checklist</Link>.
        </p>
      </div>
    </>
  );
}
