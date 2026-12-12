import type { ReactNode } from 'react';
import { Loader2, RefreshCw, Sparkles, AlertTriangle } from 'lucide-react';
import { ModuleIllustration } from './illustrations';
import type {
  EmptyStateBoundaryProps,
  EmptyStateError,
  EmptyStateModule,
  EmptyStateProps,
  EmptyStateTone,
  EmptyStateVariant,
} from './types';

const DEFAULT_MODULE_TONES: Record<EmptyStateModule, EmptyStateTone> = {
  inbox: 'indigo',
  analytics: 'sky',
  search: 'amber',
  team: 'emerald',
  billing: 'rose',
  custom: 'neutral',
};

const TONE_CLASSES: Record<
  EmptyStateTone,
  {
    badge: string;
    primaryBtn: string;
    chip: string;
  }
> = {
  neutral: {
    badge: 'bg-slate-100 text-slate-700 border-slate-200',
    primaryBtn:
      'bg-slate-900 text-white hover:bg-slate-800 focus-visible:ring-slate-500',
    chip: 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 focus-visible:ring-slate-400',
  },
  indigo: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    primaryBtn:
      'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500',
    chip: 'border-indigo-200/80 bg-indigo-50/40 text-indigo-800 hover:bg-indigo-50 focus-visible:ring-indigo-400',
  },
  emerald: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    primaryBtn:
      'bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-500',
    chip: 'border-emerald-200/80 bg-emerald-50/40 text-emerald-800 hover:bg-emerald-50 focus-visible:ring-emerald-400',
  },
  amber: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    primaryBtn:
      'bg-amber-600 text-white hover:bg-amber-700 focus-visible:ring-amber-500',
    chip: 'border-amber-200/80 bg-amber-50/40 text-amber-900 hover:bg-amber-50 focus-visible:ring-amber-400',
  },
  rose: {
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    primaryBtn:
      'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500',
    chip: 'border-rose-200/80 bg-rose-50/40 text-rose-800 hover:bg-rose-50 focus-visible:ring-rose-400',
  },
  sky: {
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
    primaryBtn:
      'bg-sky-600 text-white hover:bg-sky-700 focus-visible:ring-sky-500',
    chip: 'border-sky-200/80 bg-sky-50/40 text-sky-800 hover:bg-sky-50 focus-visible:ring-sky-400',
  },
};

const VARIANT_CLASSES: Record<EmptyStateVariant, string> = {
  default:
    'rounded-2xl border border-dashed border-slate-300 bg-white/90 px-6 py-12 text-center shadow-xs',
  compact:
    'rounded-xl border border-dashed border-slate-300 bg-white px-5 py-7 text-center',
  card:
    'rounded-2xl border border-slate-200 bg-white px-6 py-11 text-center shadow-sm',
  inline:
    'rounded-xl border border-slate-200 bg-slate-50/80 px-5 py-5 text-left',
};

function validateEmptyStateProps(
  title: string,
  description: string
): string | null {
  if (typeof title !== 'string' || title.trim().length === 0) {
    return 'Invalid EmptyState configuration: "title" must be a non-empty string.';
  }
  if (typeof description !== 'string' || description.trim().length === 0) {
    return 'Invalid EmptyState configuration: "description" must be a non-empty string.';
  }
  return null;
}

/**
 * Standalone, reusable EmptyState component supporting five contextual modules,
 * loading skeletons, error recovery, invalid-input guards, keyboard accessibility,
 * and responsive layout variants.
 */
export function EmptyState({
  module = 'custom',
  status = 'empty',
  variant = 'default',
  tone,
  title,
  description,
  illustration,
  badge,
  primaryAction,
  secondaryAction,
  suggestions,
  error,
  loadingLabel = 'Loading module content…',
  invalidReason,
  keyboardHint,
  children,
  className = '',
  ariaLabel,
  testId,
}: EmptyStateProps) {
  const resolvedTone = tone ?? DEFAULT_MODULE_TONES[module] ?? 'neutral';
  const toneStyle = TONE_CLASSES[resolvedTone];
  const isInline = variant === 'inline';
  const isCompact = variant === 'compact' || isInline;

  // Defensive prop check: malformed required inputs never crash or emit console errors.
  const propValidationError = validateEmptyStateProps(title, description);
  const effectiveStatus =
    status === 'loading'
      ? 'loading'
      : status === 'error'
        ? 'error'
        : propValidationError || status === 'invalid' || Boolean(invalidReason)
          ? 'invalid'
          : 'empty';

  const containerClasses = `${VARIANT_CLASSES[variant]} ${className}`.trim();

  if (effectiveStatus === 'loading') {
    return (
      <section
        role="status"
        aria-live="polite"
        aria-busy="true"
        aria-label={ariaLabel ?? loadingLabel}
        data-testid={testId}
        className={`${containerClasses} select-none`}
      >
        <div
          className={
            isInline
              ? 'flex flex-col gap-4 sm:flex-row sm:items-center'
              : 'mx-auto flex max-w-md flex-col items-center'
          }
        >
          <div
            aria-hidden="true"
            className={`skeleton-shimmer shrink-0 rounded-full ${
              isCompact ? 'h-14 w-14' : 'h-24 w-24'
            }`}
          />
          <div
            className={`w-full space-y-3 ${
              isInline ? 'flex-1' : 'mt-5 flex flex-col items-center'
            }`}
          >
            <div className="skeleton-shimmer h-5 w-24 rounded-full" />
            <div className="skeleton-shimmer h-6 w-3/4 max-w-xs rounded-lg" />
            <div className="skeleton-shimmer h-4 w-full max-w-sm rounded-md" />
            <div className="skeleton-shimmer h-4 w-5/6 max-w-xs rounded-md" />
            <div
              className={`flex gap-3 pt-2 ${
                isInline ? 'justify-start' : 'justify-center'
              }`}
            >
              <div className="skeleton-shimmer h-9 w-36 rounded-lg" />
              <div className="skeleton-shimmer h-9 w-28 rounded-lg" />
            </div>
          </div>
        </div>
        <span className="sr-only">{loadingLabel}</span>
      </section>
    );
  }

  if (effectiveStatus === 'error') {
    const resolvedError: EmptyStateError = error ?? {
      title: 'Something went wrong',
      message: 'We could not load this module right now. Please try again.',
    };

    return (
      <section
        role="alert"
        aria-live="assertive"
        aria-label={ariaLabel ?? resolvedError.title ?? 'Module error'}
        data-testid={testId}
        className={`${containerClasses} border-rose-200 bg-rose-50/40`}
      >
        <div
          className={
            isInline
              ? 'flex flex-col gap-4 sm:flex-row sm:items-start'
              : 'mx-auto flex max-w-md flex-col items-center'
          }
        >
          <div className="shrink-0">
            <ModuleIllustration
              module={module}
              tone="rose"
              mode="error"
              compact={isCompact}
            />
          </div>

          <div className={isInline ? 'flex-1 space-y-2' : 'mt-4 space-y-2'}>
            {resolvedError.code ? (
              <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-100/80 px-2.5 py-0.5 font-mono text-xs font-medium text-rose-800">
                {resolvedError.code}
              </span>
            ) : null}

            <h3 className="text-lg font-semibold tracking-tight text-slate-900">
              {resolvedError.title ?? 'Unable to load module'}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              {resolvedError.message}
            </p>

            <div
              className={`flex flex-wrap items-center gap-2.5 pt-3 ${
                isInline ? 'justify-start' : 'justify-center'
              }`}
            >
              {resolvedError.onRetry ? (
                <button
                  type="button"
                  onClick={resolvedError.onRetry}
                  className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>{resolvedError.retryLabel ?? 'Try again'}</span>
                </button>
              ) : null}
              {secondaryAction ? (
                <button
                  type="button"
                  onClick={secondaryAction.onClick}
                  disabled={secondaryAction.disabled}
                  aria-label={secondaryAction.ariaLabel}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {secondaryAction.icon}
                  <span>{secondaryAction.label}</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (effectiveStatus === 'invalid') {
    const reason =
      invalidReason ??
      propValidationError ??
      'Input values could not be validated. Adjust your parameters and try again.';

    return (
      <section
        role="alert"
        aria-live="assertive"
        aria-label={ariaLabel ?? 'Invalid input state'}
        data-testid={testId}
        className={`${containerClasses} border-amber-300 bg-amber-50/40`}
      >
        <div
          className={
            isInline
              ? 'flex flex-col gap-4 sm:flex-row sm:items-start'
              : 'mx-auto flex max-w-md flex-col items-center'
          }
        >
          <div className="shrink-0">
            <ModuleIllustration
              module={module}
              tone="amber"
              mode="invalid"
              compact={isCompact}
            />
          </div>

          <div className={isInline ? 'flex-1 space-y-2' : 'mt-4 space-y-2'}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Input validation required</span>
            </span>

            <h3 className="text-lg font-semibold tracking-tight text-slate-900">
              {title && title.trim().length > 0 ? title : 'Invalid configuration'}
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">{reason}</p>

            {(primaryAction || secondaryAction) && (
              <div
                className={`flex flex-wrap items-center gap-2.5 pt-3 ${
                  isInline ? 'justify-start' : 'justify-center'
                }`}
              >
                {primaryAction ? (
                  <button
                    type="button"
                    onClick={primaryAction.onClick}
                    disabled={primaryAction.disabled}
                    aria-label={primaryAction.ariaLabel}
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {primaryAction.icon}
                    <span>{primaryAction.label}</span>
                  </button>
                ) : null}
                {secondaryAction ? (
                  <button
                    type="button"
                    onClick={secondaryAction.onClick}
                    disabled={secondaryAction.disabled}
                    aria-label={secondaryAction.ariaLabel}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {secondaryAction.icon}
                    <span>{secondaryAction.label}</span>
                  </button>
                ) : null}
              </div>
            )}

            {children ? <div className="pt-3">{children}</div> : null}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      role="status"
      aria-live="polite"
      aria-label={ariaLabel ?? title}
      data-testid={testId}
      className={containerClasses}
    >
      <div
        className={
          isInline
            ? 'flex flex-col gap-5 sm:flex-row sm:items-start'
            : 'mx-auto flex max-w-lg flex-col items-center'
        }
      >
        <div className="shrink-0">
          {illustration ?? (
            <ModuleIllustration
              module={module}
              tone={resolvedTone}
              mode="empty"
              compact={isCompact}
            />
          )}
        </div>

        <div className={isInline ? 'min-w-0 flex-1 space-y-2' : 'mt-5 w-full space-y-2.5'}>
          {badge ? (
            <div>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${toneStyle.badge}`}
              >
                {badge}
              </span>
            </div>
          ) : null}

          <h3
            className={`font-semibold tracking-tight text-slate-900 ${
              isCompact ? 'text-base' : 'text-lg sm:text-xl'
            }`}
          >
            {title}
          </h3>

          <p
            className={`${
              isInline ? '' : 'mx-auto'
            } max-w-md text-sm leading-relaxed text-slate-600`}
          >
            {description}
          </p>

          {(primaryAction || secondaryAction) && (
            <div
              className={`flex flex-wrap items-center gap-2.5 pt-2 ${
                isInline ? 'justify-start' : 'justify-center'
              }`}
            >
              {primaryAction ? (
                <button
                  type="button"
                  onClick={primaryAction.onClick}
                  disabled={primaryAction.disabled || primaryAction.loading}
                  aria-busy={primaryAction.loading || undefined}
                  aria-label={primaryAction.ariaLabel}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium shadow-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${toneStyle.primaryBtn}`}
                >
                  {primaryAction.loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    primaryAction.icon
                  )}
                  <span>{primaryAction.label}</span>
                  {primaryAction.shortcut ? (
                    <kbd className="hidden rounded bg-white/20 px-1.5 py-0.5 text-[11px] font-medium sm:inline-block">
                      {primaryAction.shortcut}
                    </kbd>
                  ) : null}
                </button>
              ) : null}

              {secondaryAction ? (
                <button
                  type="button"
                  onClick={secondaryAction.onClick}
                  disabled={secondaryAction.disabled || secondaryAction.loading}
                  aria-busy={secondaryAction.loading || undefined}
                  aria-label={secondaryAction.ariaLabel}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {secondaryAction.icon}
                  <span>{secondaryAction.label}</span>
                </button>
              ) : null}
            </div>
          )}

          {suggestions && suggestions.length > 0 ? (
            <div className="pt-3">
              <p
                className={`mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-500 ${
                  isInline ? 'justify-start' : 'justify-center'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quick suggestions</span>
              </p>
              <div
                className={`flex flex-wrap gap-2 ${
                  isInline ? 'justify-start' : 'justify-center'
                }`}
              >
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion.id}
                    type="button"
                    onClick={suggestion.onSelect}
                    title={suggestion.description}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${toneStyle.chip}`}
                  >
                    {suggestion.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {children ? <div className="pt-3">{children}</div> : null}

          {keyboardHint ? (
            <p className="pt-2 text-xs text-slate-400">{keyboardHint}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * Convenience data-boundary wrapper that handles loading, error, invalid-data,
 * null/undefined/empty arrays, and populated state rendering automatically.
 */
export function EmptyStateBoundary<T>({
  items,
  isLoading = false,
  error = null,
  validate,
  emptyState,
  children,
}: EmptyStateBoundaryProps<T>): ReactNode {
  if (isLoading) {
    return <EmptyState {...emptyState} status="loading" />;
  }

  if (error) {
    const normalizedError: EmptyStateError =
      typeof error === 'string' ? { message: error } : error;
    return <EmptyState {...emptyState} status="error" error={normalizedError} />;
  }

  if (validate) {
    const validationIssue = validate(items);
    if (validationIssue) {
      return (
        <EmptyState
          {...emptyState}
          status="invalid"
          invalidReason={validationIssue}
        />
      );
    }
  }

  if (!items || !Array.isArray(items) || items.length === 0) {
    return <EmptyState {...emptyState} status="empty" />;
  }

  return <>{children(items)}</>;
}
