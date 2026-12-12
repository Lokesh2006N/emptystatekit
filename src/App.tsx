import { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CreditCard,
  Inbox,
  Layers,
  LayoutGrid,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  EmptyState,
  type EmptyStateModule,
  type EmptyStateStatus,
  type EmptyStateVariant,
} from './components/EmptyState';
import {
  AnalyticsModuleView,
  BillingModuleView,
  InboxModuleView,
  SearchModuleView,
  TeamModuleView,
  type ModuleStateControls,
} from './components/ModuleViews';
import { PropsAndDocsPanel } from './components/PropsAndDocsPanel';
import {
  DATASETS,
  MODULE_ORDER,
  type AnalyticsMetric,
  type BillingInvoice,
  type DatasetId,
  type InboxMessage,
  type SearchRecord,
  type TeamMember,
} from './data/datasets';

type ActiveView = 'workbench' | 'gallery' | 'docs';

const MODULE_ICONS: Record<Exclude<EmptyStateModule, 'custom'>, typeof Inbox> = {
  inbox: Inbox,
  analytics: BarChart3,
  search: Search,
  team: Users,
  billing: CreditCard,
};

const STATE_OPTIONS: { id: 'auto' | EmptyStateStatus; label: string }[] = [
  { id: 'auto', label: 'Live / Interactive' },
  { id: 'empty', label: 'Empty' },
  { id: 'loading', label: 'Loading' },
  { id: 'error', label: 'Error' },
  { id: 'invalid', label: 'Invalid Input' },
];

const VARIANT_OPTIONS: EmptyStateVariant[] = ['default', 'card', 'compact', 'inline'];

export function App() {
  const [datasetId, setDatasetId] = useState<DatasetId>('vespera');
  const [activeModule, setActiveModule] =
    useState<Exclude<EmptyStateModule, 'custom'>>('inbox');
  const [activeView, setActiveView] = useState<ActiveView>('workbench');
  const [forcedStatus, setForcedStatus] = useState<'auto' | EmptyStateStatus>('empty');
  const [variant, setVariant] = useState<EmptyStateVariant>('default');
  const [notification, setNotification] = useState<string | null>(null);

  // Per-module simulated state initialized empty so contextual empty states appear first
  const [inboxItems, setInboxItems] = useState<InboxMessage[]>([]);
  const [analyticsMetrics, setAnalyticsMetrics] = useState<AnalyticsMetric[]>([]);
  const [searchRecords, setSearchRecords] = useState<SearchRecord[]>(
    DATASETS.vespera.sampleData.search
  );
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [billingInvoices, setBillingInvoices] = useState<BillingInvoice[]>([]);

  const loadingTimerRef = useRef<number | null>(null);
  const notifyTimerRef = useRef<number | null>(null);

  const dataset = DATASETS[datasetId];

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
      if (notifyTimerRef.current) window.clearTimeout(notifyTimerRef.current);
    };
  }, []);

  const pushNotification = (msg: string) => {
    setNotification(msg);
    if (notifyTimerRef.current) window.clearTimeout(notifyTimerRef.current);
    notifyTimerRef.current = window.setTimeout(() => {
      setNotification(null);
    }, 3400);
  };

  const handleDatasetSwitch = (nextId: DatasetId) => {
    setDatasetId(nextId);
    setInboxItems([]);
    setAnalyticsMetrics([]);
    setSearchRecords(DATASETS[nextId].sampleData.search);
    setTeamMembers([]);
    setBillingInvoices([]);
    setForcedStatus('empty');
    pushNotification(
      `Switched reusable EmptyState kit to "${DATASETS[nextId].brandName}".`
    );
  };

  const simulateLoadingThenPopulate = (populateFn: () => void) => {
    if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
    setForcedStatus('loading');
    loadingTimerRef.current = window.setTimeout(() => {
      populateFn();
      setForcedStatus('auto');
      pushNotification('Loaded simulated sample data.');
    }, 550);
  };

  const moduleControls: ModuleStateControls = {
    forcedStatus,
    variant,
    onStatusResetToAuto: () => setForcedStatus('auto'),
    onSimulateLoadingThenPopulate: simulateLoadingThenPopulate,
    onNotify: pushNotification,
  };

  const itemCounts: Record<Exclude<EmptyStateModule, 'custom'>, number> = {
    inbox: inboxItems.length,
    analytics: analyticsMetrics.length,
    search: searchRecords.length,
    team: teamMembers.length,
    billing: billingInvoices.length,
  };

  const resolvedDocStatus: EmptyStateStatus =
    forcedStatus === 'auto' ? 'empty' : forcedStatus;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                  Empty State Kit
                </h1>
                <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                  5 Contextual Modules
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {dataset.brandName} · {dataset.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Dataset Switcher */}
            <div
              role="group"
              aria-label="Select mock dataset"
              className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
            >
              {(['vespera', 'helios'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleDatasetSwitch(id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    datasetId === id
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {DATASETS[id].accentLabel}
                </button>
              ))}
            </div>

            {/* Primary View Switcher */}
            <nav
              aria-label="Prototype views"
              className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                onClick={() => setActiveView('workbench')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  activeView === 'workbench'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Workbench</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('gallery')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  activeView === 'gallery'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All 5 Modules</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('docs')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  activeView === 'docs'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>API & Plan</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Live feedback banner */}
        <div aria-live="polite" className="mb-4 min-h-7">
          {notification && (
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-medium text-indigo-800 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" aria-hidden="true" />
              <span>{notification}</span>
            </div>
          )}
        </div>

        {activeView === 'workbench' && (
          <div className="grid gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
            {/* Module Sidebar */}
            <aside aria-label="Module selector" className="space-y-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Five Product Modules
                </p>
                <div className="space-y-1">
                  {MODULE_ORDER.map((modId) => {
                    const mod = dataset.modules[modId];
                    const Icon = MODULE_ICONS[modId];
                    const selected = activeModule === modId;
                    return (
                      <button
                        key={modId}
                        type="button"
                        onClick={() => setActiveModule(modId)}
                        aria-current={selected ? 'page' : undefined}
                        className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                          selected
                            ? 'bg-indigo-50 text-indigo-950 ring-1 ring-indigo-200'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            selected ? 'text-indigo-600' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-semibold">
                              {mod.navLabel}
                            </span>
                            <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[11px] text-slate-500 ring-1 ring-slate-200">
                              {itemCounts[modId]}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-slate-500">
                            {mod.navSummary}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-xs">
                <p className="font-semibold text-slate-800">Keyboard & Edge Guide</p>
                <ul className="mt-2 space-y-1.5 text-slate-500">
                  <li>• Tab moves across state pills, inputs, actions, and chips.</li>
                  <li>• Switch datasets above to verify zero-coupling reuse.</li>
                  <li>• Use Invalid Input state or bad query/email to test guards.</li>
                </ul>
              </div>
            </aside>

            {/* Interactive Canvas */}
            <section className="space-y-4">
              {/* State & Variant Inspector Bar */}
              <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    State:
                  </span>
                  {STATE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setForcedStatus(opt.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        forcedStatus === opt.id
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Variant:
                  </span>
                  {VARIANT_OPTIONS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVariant(v)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium capitalize transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        variant === v
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {activeModule === 'inbox' && (
                <InboxModuleView
                  dataset={dataset}
                  items={inboxItems}
                  setItems={setInboxItems}
                  controls={moduleControls}
                />
              )}
              {activeModule === 'analytics' && (
                <AnalyticsModuleView
                  dataset={dataset}
                  metrics={analyticsMetrics}
                  setMetrics={setAnalyticsMetrics}
                  controls={moduleControls}
                />
              )}
              {activeModule === 'search' && (
                <SearchModuleView
                  dataset={dataset}
                  records={searchRecords}
                  setRecords={setSearchRecords}
                  controls={moduleControls}
                />
              )}
              {activeModule === 'team' && (
                <TeamModuleView
                  dataset={dataset}
                  members={teamMembers}
                  setMembers={setTeamMembers}
                  controls={moduleControls}
                />
              )}
              {activeModule === 'billing' && (
                <BillingModuleView
                  dataset={dataset}
                  invoices={billingInvoices}
                  setInvoices={setBillingInvoices}
                  controls={moduleControls}
                />
              )}
            </section>
          </div>
        )}

        {activeView === 'gallery' && (
          <section aria-label="All five contextual empty states" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Five Contextual Empty States — {dataset.brandName}
                </h2>
                <p className="text-xs text-slate-500">
                  Side-by-side comparison showing one reusable EmptyState component adapted across five modules
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['empty', 'loading', 'error', 'invalid'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setForcedStatus(st)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      resolvedDocStatus === st
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {MODULE_ORDER.map((modId) => {
                const mod = dataset.modules[modId];
                return (
                  <div
                    key={modId}
                    className={modId === 'billing' ? 'md:col-span-2' : undefined}
                  >
                    <div className="mb-2 flex items-center justify-between px-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {mod.navLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModule(modId);
                          setActiveView('workbench');
                        }}
                        className="text-xs font-medium text-indigo-600 hover:text-indigo-700 focus-visible:outline-none focus-visible:underline"
                      >
                        Open in workbench →
                      </button>
                    </div>
                    <EmptyState
                      module={modId}
                      variant="card"
                      status={resolvedDocStatus}
                      tone={mod.tone}
                      badge={mod.badge}
                      title={mod.title}
                      description={mod.description}
                      loadingLabel={mod.loadingLabel}
                      invalidReason={
                        resolvedDocStatus === 'invalid'
                          ? `Simulated validation guard triggered for ${mod.navLabel}.`
                          : undefined
                      }
                      error={
                        resolvedDocStatus === 'error'
                          ? {
                              title: mod.errorTitle,
                              message: mod.errorMessage,
                              code: mod.errorCode,
                              onRetry: () => {
                                setForcedStatus('empty');
                                pushNotification(`Retried ${mod.navLabel}.`);
                              },
                            }
                          : null
                      }
                      primaryAction={{
                        label: mod.primaryLabel,
                        onClick: () => {
                          setActiveModule(modId);
                          setActiveView('workbench');
                          pushNotification(`Inspecting ${mod.navLabel} in workbench.`);
                        },
                      }}
                      secondaryAction={{
                        label: mod.secondaryLabel,
                        onClick: () => pushNotification(`Triggered "${mod.secondaryLabel}".`),
                      }}
                      suggestions={mod.suggestions.map((s) => ({
                        ...s,
                        onSelect: () => pushNotification(`Selected "${s.label}".`),
                      }))}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeView === 'docs' && (
          <PropsAndDocsPanel
            dataset={dataset}
            activeModule={activeModule}
            variant={variant}
            status={resolvedDocStatus}
          />
        )}
      </main>
    </div>
  );
}

export default App;
