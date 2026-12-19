# IFRS 18 Ready: practice website

A small website that helps a finance team in Pakistan prepare for the move from **IAS 1** to **IFRS 18 Presentation and Disclosure in Financial Statements**.

> This is a practice site for learning only. It is not professional advice.

## What is on the site

| Page | What it does |
|---|---|
| **Home** (`/`) | Explains what IFRS 18 is and gives four key facts: when it was issued, when it is effective, what it replaces and how it is applied. |
| **What changes** (`/what-changes`) | The five main changes, each in two or three plain sentences. |
| **Your dates** (`/your-dates`) | Pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate. |
| **Checklist** (`/checklist`) | Eight transition tasks you can tick, with a count of tasks done. |

Every page has the same header (links to all four pages) and footer.

**Privacy:** the site has no database, no sign-in and no secret keys, and sends no data anywhere. Checklist ticks are saved only in your own browser (its "local storage"). Clearing your browser data removes them.

## Where the facts come from

Every fact comes from the IFRS Foundation's own pages, and each page of the site links to its source:

- **Issued 9 April 2024**: [IFRS 18 supporting material](https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18.html)
- **Effective for annual reporting periods beginning on or after 1 January 2027, earlier application permitted; replaces IAS 1**: [IFRS 18 standard page](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/)
- **Applied retrospectively, comparatives restated under IAS 8, interim statements in the first year (p15); the five changes (p4–14)**: [IFRS 18 Project Summary, April 2024 (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf)
- **What is carried forward from IAS 1**: [IFRS 18 on one page (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf)

The full text of the standard needs an IFRS Digital subscription, so it was not used. The Project Summary is written by IFRS Foundation staff and says it is not authoritative.

## How to run it on your computer

You need [Node.js](https://nodejs.org) (the "LTS" version is fine).

1. Open a terminal (PowerShell on Windows) in this folder.
2. Install the building blocks (only needed the first time):
   ```
   npm install
   ```
3. Start the site:
   ```
   npm run dev
   ```
4. Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the terminal to stop.

Other useful commands:

- `npm run lint`: checks the code for common mistakes.
- `npm run build`: builds the finished site, the same way Vercel will.

## How to change the colours

All colours are in **one file**: `app/globals.css`. At the top you will find a list like this:

```css
:root {
  --brand: #0b5d3b;        /* Main colour: header bar, headings, buttons */
  --brand-dark: #073d27;   /* Darker shade: footer, button hover */
  --brand-light: #e6f2ec;  /* Pale shade: highlighted boxes */
  --on-brand: #ffffff;     /* Text that sits on the main colour */
  ...
}
```

Change the colour code after a name (for example, replace `#0b5d3b` with `#1f3a93` for dark blue), save the file, and the whole site updates. The pages use only these names, never colour codes of their own. Keep text readable: dark text on light backgrounds, and light text (`--on-brand`) on the main colour.

## Where things are

| File | What it holds |
|---|---|
| `app/globals.css` | All colours and layout |
| `app/layout.tsx` | The frame around every page (header and footer) |
| `components/Header.tsx`, `components/Footer.tsx` | The header menu and the footer wording |
| `app/page.tsx` | Home page |
| `app/what-changes/page.tsx` | What changes page |
| `app/your-dates/page.tsx` | Your dates page |
| `app/checklist/page.tsx` | Checklist page |
| `lib/sources.ts` | The IFRS Foundation source links |

## Publishing on Vercel

1. Commit and push this folder with GitHub Desktop.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import this GitHub repository.
3. Keep the default settings (Vercel detects Next.js) and click **Deploy**. No environment variables are needed.
