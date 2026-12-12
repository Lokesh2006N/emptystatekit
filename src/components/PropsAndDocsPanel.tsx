import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { EmptyStateModule, EmptyStateStatus, EmptyStateVariant } from './EmptyState';
import type { WorkspaceDataset } from '../data/datasets';

interface PropsAndDocsPanelProps {
  dataset: WorkspaceDataset;
  activeModule: Exclude<EmptyStateModule, 'custom'>;
  variant: EmptyStateVariant;
  status: EmptyStateStatus;
}

const PROP_ROWS = [
  {
    name: 'module',
    type: "'inbox' | 'analytics' | 'search' | 'team' | 'billing' | 'custom'",
    defaultVal: "'custom'",
    description: 'Selects default contextual SVG illustration and tone palette.',
  },
  {
    name: 'status',
    type: "'empty' | 'loading' | 'error' | 'invalid'",
    defaultVal: "'empty'",
    description: 'Switches between empty view, shimmer skeleton, error recovery, or validation.',
  },
  {
    name: 'variant',
    type: "'default' | 'compact' | 'card' | 'inline'",
    defaultVal: "'default'",
    description: 'Controls container density, border styling, and responsive alignment.',
  },
  {
    name: 'tone',
    type: "'neutral' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky'",
    defaultVal: 'module default',
    description: 'Overrides accent badge, action button, and chip colors.',
  },
  {
    name: 'title',
    type: 'string (required)',
    defaultVal: '—',
    description: 'Primary heading. Empty/whitespace triggers graceful invalid-state guard.',
  },
  {
    name: 'description',
    type: 'string (required)',
    defaultVal: '—',
    description: 'Supporting copy guiding next user action.',
  },
  {
    name: 'primaryAction / secondaryAction',
    type: 'EmptyStateAction',
    defaultVal: 'undefined',
    description: 'Accessible action buttons with optional loading spinner and shortcut pill.',
  },
  {
    name: 'suggestions',
    type: 'readonly EmptyStateSuggestion[]',
    defaultVal: 'undefined',
    description: 'Quick-pick contextual chips for filter resets or sample presets.',
  },
  {
    name: 'error',
    type: 'EmptyStateError | null',
    defaultVal: 'null',
    description: 'Structured error message, diagnostic code, and retry callback.',
  },
  {
    name: 'invalidReason',
    type: 'string',
    defaultVal: 'undefined',
    description: 'Explicit validation message rendered when status is invalid.',
  },
];

const THREE_DAY_PLAN = [
  {
    day: 'Day 1',
    focus: 'Define API, Data & Sketches',
    deliverables:
      'Designed typed EmptyStateProps & EmptyStateBoundary<T>, two independent mock datasets (Vespera Ops & Helios Commerce), and contextual states for 5 modules.',
  },
  {
    day: 'Day 2',
    focus: 'Build Component & Accessibility',
    deliverables:
      'Implemented standalone EmptyState + bespoke SVG illustrations, loading/empty/error/invalid lifecycles, ARIA live regions (status/alert), and keyboard-first actions.',
  },
  {
    day: 'Day 3',
    focus: 'Test Edge Cases & Document',
    deliverables:
      'Verified normal, empty, and invalid inputs via Vitest + React Testing Library, responsive layouts, dataset swap reuse, and GitHub Pages deployment.',
  },
];

export function PropsAndDocsPanel({
  dataset,
  activeModule,
  variant,
  status,
}: PropsAndDocsPanelProps) {
  const [copied, setCopied] = useState(false);
  const mod = dataset.modules[activeModule];

  const snippet = `import { EmptyState, EmptyStateBoundary } from './components/EmptyState';

export function ${activeModule[0].toUpperCase() + activeModule.slice(1)}Panel() {
  return (
    <EmptyState
      module="${activeModule}"
      variant="${variant}"
      status="${status}"
      tone="${mod.tone}"
      badge="${mod.badge}"
      title="${mod.title}"
      description="${mod.description}"
      primaryAction={{
        label: "${mod.primaryLabel}",
        onClick: () => handleLoadSample(),
      }}
      secondaryAction={{
        label: "${mod.secondaryLabel}",
        onClick: () => handleSecondary(),
      }}
      keyboardHint="${mod.keyboardHint}"
    />
  );
}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="space-y-8">
      {/* Integration snippet */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Integration Example ({dataset.brandName} · {mod.navLabel})
            </h2>
            <p className="text-xs text-slate-500">
              Live TSX snippet reflecting your current module, variant, and status selection
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy TSX</span>
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto bg-slate-950 p-5 text-xs leading-relaxed text-slate-100">
          <code>{snippet}</code>
        </pre>
      </section>

      {/* Typed Props Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            Component API (`EmptyStateProps`)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Standalone reusable TypeScript module exported from{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">
              src/components/EmptyState
            </code>
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
              <tr>
                <th className="px-4 py-3">Prop</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Default</th>
                <th className="px-4 py-3">Behavior</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {PROP_ROWS.map((row) => (
                <tr key={row.name} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-mono font-semibold text-indigo-700">
                    {row.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-700">{row.type}</td>
                  <td className="px-4 py-3 font-mono text-slate-500">{row.defaultVal}</td>
                  <td className="px-4 py-3 text-slate-600">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Three-Day Execution Plan */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-base font-semibold text-slate-900">
          Three-Day Execution Plan
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {THREE_DAY_PLAN.map((item) => (
            <div
              key={item.day}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <span className="inline-flex rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                {item.day}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-slate-900">
                {item.focus}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.deliverables}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
