# Empty State Kit — Contextual UI States Prototype

A standalone, reusable React + TypeScript **Empty State Kit** built for simulated multi-module product environments. It provides a strongly typed `EmptyState` component, an `EmptyStateBoundary<T>` data wrapper, contextual SVG illustrations across **five modules**, mock datasets proving zero-coupling reuse, and full loading/empty/error/invalid-input lifecycle handling.

## Five Contextual Modules

1. **Inbox & Triage (`inbox`)** — Zero-unread celebration, priority filter recovery, and simulated escalation actions.
2. **Analytics & Telemetry (`analytics`)** — Empty time-series window, date-range validation guard, and 7-day sample KPI loader.
3. **Search & Discovery (`search`)** — Zero-result query recovery, syntax validation (`[[` / short queries), and quick-filter suggestion chips.
4. **Team & Permissions (`team`)** — Empty seat roster with an accessible inline email/role invite form and quick-add presets.
5. **Billing & Invoices (`billing`)** — Sandbox trial ledger, sample invoice generation, and simulated payment error recovery.

## Reusable Component API (`src/components/EmptyState`)

- `EmptyState`: Core presentational & interactive component accepting `module`, `status` (`empty | loading | error | invalid`), `variant` (`default | compact | card | inline`), `tone`, `title`, `description`, `badge`, `primaryAction`, `secondaryAction`, `suggestions`, `error`, `invalidReason`, and `keyboardHint`.
- `EmptyStateBoundary<T>`: Generic wrapper that inspects `items`, `isLoading`, `error`, and `validate` to transition automatically between lifecycle states and populated UI.
- **Defensive validation**: Passing empty or whitespace-only `title`/`description` values renders a safe validation fallback without throwing or logging console errors.

### Quick Integration Example

```tsx
import { EmptyStateBoundary } from './components/EmptyState';

export function OrdersEmptyExample({ orders, isLoading, error, onReload }) {
  return (
    <EmptyStateBoundary
      items={orders}
      isLoading={isLoading}
      error={error}
      emptyState={{
        module: 'billing',
        variant: 'card',
        badge: '0 statements',
        title: 'No invoices generated yet',
        description: 'Generate a simulated monthly statement to preview billing.',
        primaryAction: {
          label: 'Generate sample invoice',
          onClick: onReload,
        },
      }}
    >
      {(rows) => <InvoiceTable rows={rows} />}
    </EmptyStateBoundary>
  );
}
```

## Three-Day Execution Plan

| Day | Focus | Deliverables |
| --- | --- | --- |
| **Day 1** | API & Data Design | Typed `EmptyStateProps` & `EmptyStateBoundary<T>`, 2 independent mock datasets (`Vespera Ops` & `Helios Commerce`), 5 module specs. |
| **Day 2** | Component & A11y | Standalone `EmptyState`, bespoke module SVG illustrations, loading/empty/error/invalid states, ARIA live regions (`role="status"` / `role="alert"`), keyboard focus rings. |
| **Day 3** | Testing & Deployment | Vitest + React Testing Library suite covering all 5 modules, edge/invalid inputs, dataset reuse, responsive layout, and GitHub Pages deployment. |

## Scripts

```bash
npm install
npm run dev      # Start local Vite dev server
npm test         # Run Vitest unit & accessibility tests
npm run build    # Type-check & build production bundle
```
