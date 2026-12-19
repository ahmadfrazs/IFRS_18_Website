import type { Source } from "@/lib/sources";

// A small "Source: ..." line shown under a fact.
// "detail" is optional, e.g. "page 5".
export default function SourceLink({ source, detail }: { source: Source; detail?: string }) {
  return (
    <p className="source">
      Source:{" "}
      <a href={source.url} target="_blank" rel="noopener noreferrer">
        {source.title}
      </a>
      {detail ? `, ${detail}` : ""}
    </p>
  );
}
