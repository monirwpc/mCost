# mCost
Live URL: https://monirwpc.github.io/mCost/

A daily expense tracker. Quick add, categories, day-grouped ledger, monthly budget with category caps, dark/light themes. Local-first: all data stays in this browser.

## Stack

React 19 + Vite 8 + TypeScript, Vitest. No backend.

## Run

```bash
npm install
npm run dev        # dev server
npm test           # unit tests
npm run build      # typecheck + production build
npm run lint       # oxlint
```

## Data

- Expenses and budgets live in `localStorage` (`mcost.*` keys).
- Money is integer cents end-to-end; formatted at the edge with `Intl.NumberFormat` (BDT).
- Corrupt stored payloads are backed up under a `.corrupt` key and the app starts empty rather than bricking.
- First run seeds sample data for the current month, marked "Sample" and removable with one click.

## Design system

Tokens live in `src/styles/tokens.css` (OKLCH, light + dark authored independently). The system spec and swatch preview are in `.commandcode/design/`.
