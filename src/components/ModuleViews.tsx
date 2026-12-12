import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Mail,
  Plus,
  RotateCcw,
  Search as SearchIcon,
  ShieldCheck,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { EmptyStateBoundary } from './EmptyState';
import type { EmptyStateStatus, EmptyStateVariant } from './EmptyState';
import {
  validateInviteEmail,
  validateSearchQuery,
  type AnalyticsMetric,
  type BillingInvoice,
  type InboxMessage,
  type SearchRecord,
  type TeamMember,
  type WorkspaceDataset,
} from '../data/datasets';

export interface ModuleStateControls {
  forcedStatus: 'auto' | EmptyStateStatus;
  variant: EmptyStateVariant;
  onStatusResetToAuto: () => void;
  onSimulateLoadingThenPopulate: (populateFn: () => void) => void;
  onNotify: (msg: string) => void;
}

interface InboxModuleProps {
  dataset: WorkspaceDataset;
  items: InboxMessage[];
  setItems: React.Dispatch<React.SetStateAction<InboxMessage[]>>;
  controls: ModuleStateControls;
}

export function InboxModuleView({
  dataset,
  items,
  setItems,
  controls,
}: InboxModuleProps) {
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high'>('all');
  const copy = dataset.modules.inbox;

  const visibleItems =
    priorityFilter === 'high'
      ? items.filter((m) => m.priority === 'high')
      : items;

  const isForcedEmpty = controls.forcedStatus === 'empty';
  const boundaryItems = isForcedEmpty ? [] : visibleItems;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700">Filter:</span>
          {(['all', 'high'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setPriorityFilter(mode)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                priorityFilter === mode
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {mode === 'all' ? 'All threads' : 'High priority'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setItems([]);
                controls.onStatusResetToAuto();
                controls.onNotify('Cleared inbox queue to inspect empty state.');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear queue</span>
            </button>
          )}
        </div>
      </div>

      <EmptyStateBoundary
        items={boundaryItems}
        isLoading={controls.forcedStatus === 'loading'}
        error={
          controls.forcedStatus === 'error'
            ? {
                title: copy.errorTitle,
                message: copy.errorMessage,
                code: copy.errorCode,
                onRetry: () => {
                  controls.onSimulateLoadingThenPopulate(() =>
                    setItems(dataset.sampleData.inbox)
                  );
                },
              }
            : null
        }
        validate={() =>
          controls.forcedStatus === 'invalid'
            ? 'Invalid queue filter cursor: simulated stream token expired.'
            : null
        }
        emptyState={{
          module: 'inbox',
          variant: controls.variant,
          tone: copy.tone,
          badge: copy.badge,
          title:
            priorityFilter === 'high' && items.length > 0
              ? 'No high-priority threads remaining'
              : copy.title,
          description:
            priorityFilter === 'high' && items.length > 0
              ? 'You have unread normal-priority threads, or you can switch back to all threads.'
              : copy.description,
          loadingLabel: copy.loadingLabel,
          keyboardHint: copy.keyboardHint,
          primaryAction: {
            label:
              priorityFilter === 'high' && items.length > 0
                ? 'Show all threads'
                : copy.primaryLabel,
            shortcut: '↵',
            onClick: () => {
              if (priorityFilter === 'high' && items.length > 0) {
                setPriorityFilter('all');
                controls.onStatusResetToAuto();
              } else {
                controls.onSimulateLoadingThenPopulate(() => {
                  setPriorityFilter('all');
                  setItems(dataset.sampleData.inbox);
                });
              }
            },
          },
          secondaryAction: {
            label: copy.secondaryLabel,
            onClick: () => {
              controls.onStatusResetToAuto();
              setPriorityFilter('all');
              setItems((prev) => [
                {
                  id: `sim-${Date.now()}`,
                  sender: 'System Monitor',
                  role: 'Simulated Alert',
                  subject: 'Escalation: Simulated latency spike resolved',
                  preview: 'Created via secondary empty-state action.',
                  timestamp: 'Just now',
                  priority: 'high',
                  unread: true,
                },
                ...prev,
              ]);
              controls.onNotify('Added simulated escalation thread.');
            },
          },
          suggestions: copy.suggestions.map((s) => ({
            ...s,
            onSelect: () => {
              controls.onStatusResetToAuto();
              setItems(dataset.sampleData.inbox);
              if (s.id === 'unread-only' || s.id === 'returns') {
                setPriorityFilter('high');
              } else {
                setPriorityFilter('all');
              }
              controls.onNotify(`Applied suggestion: ${s.label}`);
            },
          })),
        }}
      >
        {(list) => (
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            {list.map((msg) => (
              <div
                key={msg.id}
                className="flex flex-col justify-between gap-3 p-4 transition hover:bg-slate-50/80 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {msg.sender}
                    </span>
                    <span className="text-xs text-slate-500">{msg.role}</span>
                    {msg.priority === 'high' && (
                      <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700">
                        High priority
                      </span>
                    )}
                    {msg.unread && (
                      <span className="h-2 w-2 rounded-full bg-indigo-600" aria-label="Unread" />
                    )}
                  </div>
                  <p className="text-sm font-medium text-slate-800">{msg.subject}</p>
                  <p className="text-xs text-slate-500">{msg.preview}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-xs text-slate-400">{msg.timestamp}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setItems((prev) => prev.filter((item) => item.id !== msg.id));
                      controls.onNotify(`Archived "${msg.subject}".`);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Resolve</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </EmptyStateBoundary>
    </div>
  );
}

interface AnalyticsModuleProps {
  dataset: WorkspaceDataset;
  metrics: AnalyticsMetric[];
  setMetrics: React.Dispatch<React.SetStateAction<AnalyticsMetric[]>>;
  controls: ModuleStateControls;
}

export function AnalyticsModuleView({
  dataset,
  metrics,
  setMetrics,
  controls,
}: AnalyticsModuleProps) {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | 'invalid'>('7d');
  const copy = dataset.modules.analytics;

  const isForcedEmpty = controls.forcedStatus === 'empty';
  const boundaryItems = isForcedEmpty ? [] : metrics;

  const rangeValidationError =
    dateRange === 'invalid'
      ? 'Start date (2026-12-20) cannot be later than end date (2026-12-12).'
      : controls.forcedStatus === 'invalid'
        ? 'Invalid metric granularity: bucket interval must be a positive integer.'
        : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-slate-700">Window:</span>
          {(
            [
              { id: '7d', label: 'Last 7 days' },
              { id: '30d', label: 'Last 30 days' },
              { id: 'invalid', label: 'Invalid range (edge test)' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDateRange(opt.id)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                dateRange === opt.id
                  ? opt.id === 'invalid'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {metrics.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMetrics([]);
              controls.onStatusResetToAuto();
              controls.onNotify('Reset analytics telemetry window.');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset data</span>
          </button>
        )}
      </div>

      <EmptyStateBoundary
        items={boundaryItems}
        isLoading={controls.forcedStatus === 'loading'}
        error={
          controls.forcedStatus === 'error'
            ? {
                title: copy.errorTitle,
                message: copy.errorMessage,
                code: copy.errorCode,
                onRetry: () => {
                  setDateRange('7d');
                  controls.onSimulateLoadingThenPopulate(() =>
                    setMetrics(dataset.sampleData.analytics)
                  );
                },
              }
            : null
        }
        validate={() => rangeValidationError}
        emptyState={{
          module: 'analytics',
          variant: controls.variant,
          tone: copy.tone,
          badge: dateRange === 'invalid' ? 'Range error' : copy.badge,
          title: copy.title,
          description: copy.description,
          loadingLabel: copy.loadingLabel,
          keyboardHint: copy.keyboardHint,
          primaryAction: {
            label: dateRange === 'invalid' ? 'Restore valid 7-day range' : copy.primaryLabel,
            onClick: () => {
              setDateRange('7d');
              controls.onSimulateLoadingThenPopulate(() =>
                setMetrics(dataset.sampleData.analytics)
              );
            },
          },
          secondaryAction: {
            label: copy.secondaryLabel,
            onClick: () => {
              setDateRange('30d');
              controls.onSimulateLoadingThenPopulate(() =>
                setMetrics(dataset.sampleData.analytics)
              );
            },
          },
          suggestions: copy.suggestions.map((s) => ({
            ...s,
            onSelect: () => {
              setDateRange('7d');
              controls.onSimulateLoadingThenPopulate(() =>
                setMetrics(dataset.sampleData.analytics)
              );
              controls.onNotify(`Loaded telemetry preset: ${s.label}`);
            },
          })),
        }}
      >
        {(list) => (
          <div className="grid gap-4 sm:grid-cols-3">
            {list.map((metric) => {
              const maxVal = Math.max(...metric.series, 1);
              return (
                <article
                  key={metric.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      {metric.label}
                    </p>
                    <TrendingUp className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-bold tracking-tight text-slate-900">
                      {metric.value}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                      {metric.delta}
                    </span>
                  </div>
                  <div
                    className="mt-4 flex h-12 items-end gap-1.5"
                    aria-label={`${metric.label} 7-point trend`}
                  >
                    {metric.series.map((val, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${Math.max(18, Math.round((val / maxVal) * 100))}%` }}
                        className="flex-1 rounded-t bg-sky-500/80 transition-all"
                      />
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </EmptyStateBoundary>
    </div>
  );
}

interface SearchModuleProps {
  dataset: WorkspaceDataset;
  records: SearchRecord[];
  setRecords: React.Dispatch<React.SetStateAction<SearchRecord[]>>;
  controls: ModuleStateControls;
}

export function SearchModuleView({
  dataset,
  records,
  setRecords,
  controls,
}: SearchModuleProps) {
  const [query, setQuery] = useState('unmatched-term');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'draft'>('all');
  const copy = dataset.modules.search;

  const queryError =
    controls.forcedStatus === 'invalid'
      ? 'Invalid search syntax forced via state inspector.'
      : validateSearchQuery(query);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredRecords = records.filter((rec) => {
    const matchesStatus = statusFilter === 'all' || rec.status === statusFilter;
    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;

    if (normalizedQuery.startsWith('status:')) {
      const target = normalizedQuery.replace('status:', '');
      return rec.status.toLowerCase() === target;
    }
    if (normalizedQuery.startsWith('owner:')) {
      const target = normalizedQuery.replace('owner:', '');
      return rec.owner.toLowerCase().includes(target);
    }
    if (normalizedQuery.startsWith('tag:')) {
      const target = normalizedQuery.replace('tag:', '');
      return rec.tags.some((t) => t.toLowerCase().includes(target));
    }
    if (normalizedQuery.startsWith('category:')) {
      const target = normalizedQuery.replace('category:', '');
      return rec.category.toLowerCase().includes(target);
    }

    return (
      rec.title.toLowerCase().includes(normalizedQuery) ||
      rec.category.toLowerCase().includes(normalizedQuery) ||
      rec.owner.toLowerCase().includes(normalizedQuery) ||
      rec.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });

  const effectiveItems =
    controls.forcedStatus === 'empty' ? [] : filteredRecords;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <SearchIcon
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="module-search-input" className="sr-only">
            Search workspace records
          </label>
          <input
            id="module-search-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (controls.forcedStatus !== 'auto') controls.onStatusResetToAuto();
            }}
            placeholder='Try "Design", "status:active", or "[[" for invalid test…'
            aria-invalid={Boolean(queryError)}
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                controls.onStatusResetToAuto();
              }}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {(['all', 'active', 'draft'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium capitalize transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                statusFilter === st
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <EmptyStateBoundary
        items={effectiveItems}
        isLoading={controls.forcedStatus === 'loading'}
        error={
          controls.forcedStatus === 'error'
            ? {
                title: copy.errorTitle,
                message: copy.errorMessage,
                code: copy.errorCode,
                onRetry: () => {
                  setQuery('');
                  setStatusFilter('all');
                  controls.onSimulateLoadingThenPopulate(() =>
                    setRecords(dataset.sampleData.search)
                  );
                },
              }
            : null
        }
        validate={() => queryError}
        emptyState={{
          module: 'search',
          variant: controls.variant,
          tone: copy.tone,
          badge: query.trim() ? `Query: "${query.trim()}"` : copy.badge,
          title: copy.title,
          description: copy.description,
          loadingLabel: copy.loadingLabel,
          keyboardHint: copy.keyboardHint,
          primaryAction: {
            label: copy.primaryLabel,
            onClick: () => {
              setQuery('');
              setStatusFilter('all');
              setRecords(dataset.sampleData.search);
              controls.onStatusResetToAuto();
              controls.onNotify('Reset search filters and restored all records.');
            },
          },
          secondaryAction: {
            label: copy.secondaryLabel,
            onClick: () => {
              const firstSuggestion = copy.suggestions[0]?.label ?? '';
              setQuery(firstSuggestion);
              setStatusFilter('all');
              controls.onStatusResetToAuto();
              controls.onNotify(`Applied query "${firstSuggestion}".`);
            },
          },
          suggestions: copy.suggestions.map((s) => ({
            ...s,
            onSelect: () => {
              setQuery(s.label);
              setStatusFilter('all');
              controls.onStatusResetToAuto();
              controls.onNotify(`Filtered by ${s.label}`);
            },
          })),
        }}
      >
        {(list) => (
          <div className="grid gap-3 sm:grid-cols-2">
            {list.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-amber-700">
                      {rec.category}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium capitalize text-slate-600">
                      {rec.status}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-semibold text-slate-900">
                    {rec.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    Owner: {rec.owner} · Updated {rec.updatedAt}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {rec.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </EmptyStateBoundary>
    </div>
  );
}

interface TeamModuleProps {
  dataset: WorkspaceDataset;
  members: TeamMember[];
  setMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  controls: ModuleStateControls;
}

export function TeamModuleView({
  dataset,
  members,
  setMembers,
  controls,
}: TeamModuleProps) {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<TeamMember['role']>('Editor');
  const [emailError, setEmailError] = useState<string | null>(null);
  const copy = dataset.modules.team;

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInviteEmail(inviteEmail);
    if (validation) {
      setEmailError(validation);
      return;
    }
    setEmailError(null);
    const trimmed = inviteEmail.trim();
    const displayName = trimmed.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = displayName
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(' ');

    setMembers((prev) => [
      ...prev,
      {
        id: `invite-${Date.now()}`,
        name: formattedName || 'New Collaborator',
        email: trimmed,
        role: inviteRole,
        status: 'invited',
        lastActive: 'Invite sent',
      },
    ]);
    setInviteEmail('');
    controls.onStatusResetToAuto();
    controls.onNotify(`Sent simulated invite to ${trimmed}.`);
  };

  const inviteForm = (
    <form
      onSubmit={handleInviteSubmit}
      noValidate
      className="mx-auto flex max-w-md flex-col gap-2 text-left sm:flex-row"
    >
      <div className="flex-1">
        <label htmlFor="team-invite-email" className="sr-only">
          Teammate email address
        </label>
        <input
          id="team-invite-email"
          type="email"
          value={inviteEmail}
          onChange={(e) => {
            setInviteEmail(e.target.value);
            if (emailError) setEmailError(null);
          }}
          placeholder="colleague@company.sim"
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? 'team-invite-error' : undefined}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
        />
      </div>
      <label htmlFor="team-invite-role" className="sr-only">
        Role
      </label>
      <select
        id="team-invite-role"
        value={inviteRole}
        onChange={(e) => setInviteRole(e.target.value as TeamMember['role'])}
        className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
      >
        <option value="Admin">Admin</option>
        <option value="Editor">Editor</option>
        <option value="Viewer">Viewer</option>
      </select>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        <span>Invite</span>
      </button>
    </form>
  );

  const effectiveItems = controls.forcedStatus === 'empty' ? [] : members;

  return (
    <div className="space-y-4">
      {members.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <div className="flex-1">{inviteForm}</div>
          <button
            type="button"
            onClick={() => {
              setMembers([]);
              controls.onStatusResetToAuto();
              controls.onNotify('Cleared workspace roster.');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear roster</span>
          </button>
        </div>
      )}

      {emailError && (
        <p
          id="team-invite-error"
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
        >
          {emailError}
        </p>
      )}

      <EmptyStateBoundary
        items={effectiveItems}
        isLoading={controls.forcedStatus === 'loading'}
        error={
          controls.forcedStatus === 'error'
            ? {
                title: copy.errorTitle,
                message: copy.errorMessage,
                code: copy.errorCode,
                onRetry: () => {
                  controls.onSimulateLoadingThenPopulate(() =>
                    setMembers(dataset.sampleData.team)
                  );
                },
              }
            : null
        }
        validate={() =>
          controls.forcedStatus === 'invalid'
            ? 'Invalid seat policy: workspace seat limit (0) cannot accommodate active members.'
            : null
        }
        emptyState={{
          module: 'team',
          variant: controls.variant,
          tone: copy.tone,
          badge: copy.badge,
          title: copy.title,
          description: copy.description,
          loadingLabel: copy.loadingLabel,
          keyboardHint: copy.keyboardHint,
          primaryAction: {
            label: copy.primaryLabel,
            onClick: () => {
              controls.onSimulateLoadingThenPopulate(() =>
                setMembers(dataset.sampleData.team)
              );
            },
          },
          secondaryAction: {
            label: copy.secondaryLabel,
            onClick: () => {
              controls.onNotify('Copied simulated invite link to clipboard preview.');
            },
          },
          suggestions: copy.suggestions.map((s, idx) => ({
            ...s,
            onSelect: () => {
              controls.onStatusResetToAuto();
              const preset: TeamMember =
                idx === 0
                  ? {
                      id: `quick-${Date.now()}`,
                      name: s.label.replace(/^Quick-add:\s*/, '').split(' (')[0],
                      email: `admin-${Date.now().toString().slice(-3)}@${dataset.id}.sim`,
                      role: 'Admin',
                      status: 'active',
                      lastActive: 'Added now',
                    }
                  : {
                      id: `quick-${Date.now()}`,
                      name: s.label.replace(/^Quick-add:\s*/, '').split(' (')[0],
                      email: `member-${Date.now().toString().slice(-3)}@${dataset.id}.sim`,
                      role: 'Viewer',
                      status: 'invited',
                      lastActive: 'Invite sent',
                    };
              setMembers((prev) => [...prev, preset]);
              controls.onNotify(`Added ${preset.name} (${preset.role}).`);
            },
          })),
          children: members.length === 0 ? inviteForm : undefined,
        }}
      >
        {(list) => (
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            {list.map((member) => (
              <div
                key={member.id}
                className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-semibold text-emerald-700">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {member.name}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {member.role}
                      </span>
                      {member.status === 'invited' && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                          Pending
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">
                      {member.email} · {member.lastActive}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMembers((prev) => prev.filter((m) => m.id !== member.id));
                    controls.onNotify(`Removed ${member.name} from simulated roster.`);
                  }}
                  className="self-start rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:self-center"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </EmptyStateBoundary>
    </div>
  );
}

interface BillingModuleProps {
  dataset: WorkspaceDataset;
  invoices: BillingInvoice[];
  setInvoices: React.Dispatch<React.SetStateAction<BillingInvoice[]>>;
  controls: ModuleStateControls;
}

export function BillingModuleView({
  dataset,
  invoices,
  setInvoices,
  controls,
}: BillingModuleProps) {
  const copy = dataset.modules.billing;
  const effectiveItems = controls.forcedStatus === 'empty' ? [] : invoices;

  return (
    <div className="space-y-4">
      {invoices.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>Simulated ledger active · {invoices.length} statements</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setInvoices((prev) => [
                  {
                    id: `inv-sim-${Date.now()}`,
                    number: `${dataset.id.toUpperCase()}-2026-0${prev.length + 13}`,
                    period: 'Dec 12 – Dec 31, 2026',
                    amount: dataset.id === 'vespera' ? '$149.00' : '$1,250.00',
                    status: 'pending',
                    issuedOn: 'Dec 12, 2026',
                  },
                  ...prev,
                ]);
                controls.onNotify('Issued a new simulated statement.');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Issue statement</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setInvoices([]);
                controls.onStatusResetToAuto();
                controls.onNotify('Cleared billing statements.');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear ledger</span>
            </button>
          </div>
        </div>
      )}

      <EmptyStateBoundary
        items={effectiveItems}
        isLoading={controls.forcedStatus === 'loading'}
        error={
          controls.forcedStatus === 'error'
            ? {
                title: copy.errorTitle,
                message: copy.errorMessage,
                code: copy.errorCode,
                onRetry: () => {
                  controls.onSimulateLoadingThenPopulate(() =>
                    setInvoices(dataset.sampleData.billing)
                  );
                },
              }
            : null
        }
        validate={() =>
          controls.forcedStatus === 'invalid'
            ? 'Invalid currency code ("ZZZ") on simulated billing profile.'
            : null
        }
        emptyState={{
          module: 'billing',
          variant: controls.variant,
          tone: copy.tone,
          badge: copy.badge,
          title: copy.title,
          description: copy.description,
          loadingLabel: copy.loadingLabel,
          keyboardHint: copy.keyboardHint,
          primaryAction: {
            label: copy.primaryLabel,
            onClick: () => {
              controls.onSimulateLoadingThenPopulate(() =>
                setInvoices(dataset.sampleData.billing)
              );
            },
          },
          secondaryAction: {
            label: copy.secondaryLabel,
            onClick: () => {
              controls.onNotify('Opened simulated annual plan preview ($1,490/yr).');
            },
          },
          suggestions: copy.suggestions.map((s) => ({
            ...s,
            onSelect: () => {
              controls.onSimulateLoadingThenPopulate(() =>
                setInvoices(dataset.sampleData.billing)
              );
              controls.onNotify(`Applied billing preset: ${s.label}`);
            },
          })),
        }}
      >
        {(list) => (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                <tr>
                  <th className="px-4 py-3">Statement</th>
                  <th className="px-4 py-3">Period</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {list.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-mono text-xs font-medium text-slate-900">
                      {inv.number}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">{inv.period}</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">{inv.amount}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${
                          inv.status === 'paid'
                            ? 'bg-emerald-50 text-emerald-700'
                            : inv.status === 'pending'
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-sky-50 text-sky-700'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          controls.onNotify(`Simulated PDF receipt ready for ${inv.number}.`)
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Receipt</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </EmptyStateBoundary>
    </div>
  );
}
