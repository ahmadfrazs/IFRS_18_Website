"use client";
// "use client" means this page runs in the visitor's browser.
//
// CHECKLIST PAGE: eight transition tasks the user can tick.
// Ticks are saved ONLY in this browser (its "local storage").
// Nothing is sent to any server; another person or device will not see them.

import { useSyncExternalStore } from "react";
import SourceLink from "@/components/SourceLink";
import { SOURCES } from "@/lib/sources";

// The eight tasks. To change a task, edit its title or detail.
// Keep each "id" unchanged, because saved ticks are linked to it.
const TASKS = [
  {
    id: "categories",
    title: "Map every profit or loss line to the five categories",
    detail: "Operating, investing, financing, income taxes and discontinued operations.",
  },
  {
    id: "subtotals",
    title: "Prepare the two new subtotals",
    detail: "Operating profit, and profit before financing and income taxes.",
  },
  {
    id: "find-mpms",
    title: "Find your management-defined performance measures",
    detail: "Look for subtotals such as 'adjusted profit' in management commentary, press releases and investor presentations.",
  },
  {
    id: "mpm-note",
    title: "Draft the single MPM note",
    detail: "Include the reconciliation to the most comparable IFRS subtotal, with tax and non-controlling interest effects.",
  },
  {
    id: "expenses",
    title: "Decide how to present operating expenses",
    detail: "By nature, by function or a mix. If by function, plan the note on depreciation, amortisation, employee benefits, impairment and inventory write-downs.",
  },
  {
    id: "grouping",
    title: "Review grouping and items labelled 'other'",
    detail: "Group items that share characteristics, split those that differ, and decide what belongs in the statements or the notes.",
  },
  {
    id: "cash-flows",
    title: "Update the statement of cash flows",
    detail: "Start the indirect method from operating profit, and reclassify interest and dividends paid and received.",
  },
  {
    id: "restate",
    title: "Restate the comparative year and plan interim reports",
    detail: "Restate the prior year retrospectively and apply IFRS 18 in interim financial statements in the first year.",
  },
];

// ---- Saving ticks in the browser ----
// The ticks are stored as a list of task ids under this name.
const STORAGE_KEY = "ifrs18-checklist-ticks";
const CHANGE_EVENT = "ifrs18-checklist-change";

function readSaved(): string {
  return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function save(ids: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Tells React when the saved ticks change (in this tab or another tab).
function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parseIds(raw: string): string[] {
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export default function ChecklistPage() {
  // While the page is first built on the server, nothing is ticked ("[]").
  // In the browser, the saved ticks are read from local storage.
  const raw = useSyncExternalStore(subscribe, readSaved, () => "[]");
  const ticked = parseIds(raw);
  const doneCount = TASKS.filter((task) => ticked.includes(task.id)).length;

  function toggle(id: string) {
    save(ticked.includes(id) ? ticked.filter((t) => t !== id) : [...ticked, id]);
  }

  return (
    <>
      <h1>Transition checklist</h1>
      <p className="lead">
        Tick each task when your team has finished it. Your ticks are saved in this browser only.
      </p>

      <p className="progress" aria-live="polite" data-testid="progress">
        {doneCount} of {TASKS.length} tasks done
      </p>
      <div className="progress-bar" aria-hidden="true">
        <div className="progress-bar-fill" style={{ width: `${(doneCount / TASKS.length) * 100}%` }} />
      </div>

      <ul className="checklist">
        {TASKS.map((task) => {
          const isDone = ticked.includes(task.id);
          return (
            <li key={task.id}>
              <label className={isDone ? "is-done" : undefined}>
                <input type="checkbox" checked={isDone} onChange={() => toggle(task.id)} />
                <span className="task-text">
                  <strong>{task.title}</strong>
                  {task.detail}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <button type="button" className="button" onClick={() => save([])}>
        Clear all ticks
      </button>

      <div className="sources-list">
        <SourceLink source={SOURCES.projectSummary} detail="pages 5–15" />
      </div>
    </>
  );
}
