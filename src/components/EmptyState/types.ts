import type { ReactNode } from 'react';

/**
 * Supported product module identifiers for contextual empty states.
 */
export type EmptyStateModule =
  | 'inbox'
  | 'analytics'
  | 'search'
  | 'team'
  | 'billing'
  | 'custom';

/**
 * Visual lifecycle state rendered by the EmptyState component.
 */
export type EmptyStateStatus = 'empty' | 'loading' | 'error' | 'invalid';

/**
 * Layout density and container treatment variants.
 */
export type EmptyStateVariant = 'default' | 'compact' | 'card' | 'inline';

/**
 * Contextual accent palette used for badges, illustrations, and focus rings.
 */
export type EmptyStateTone =
  | 'neutral'
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'sky';

/**
 * Interactive action button descriptor for primary or secondary CTAs.
 */
export interface EmptyStateAction {
  /** Visible button label. */
  label: string;
  /** Click / Enter / Space handler. */
  onClick: () => void;
  /** Prevents activation when true. */
  disabled?: boolean;
  /** Shows an inline spinner and sets aria-busy on the button. */
  loading?: boolean;
  /** Optional leading icon rendered inside the button. */
  icon?: ReactNode;
  /** Accessible override label for screen readers. */
  ariaLabel?: string;
  /** Optional keyboard shortcut hint displayed inside a <kbd> pill. */
  shortcut?: string;
}

/**
 * Quick-pick contextual suggestion chip (e.g., query preset or filter reset).
 */
export interface EmptyStateSuggestion {
  /** Stable unique identifier. */
  id: string;
  /** Chip display label. */
  label: string;
  /** Optional helper tooltip / title attribute. */
  description?: string;
  /** Handler invoked when the user activates the suggestion chip. */
  onSelect: () => void;
}

/**
 * Structured error payload displayed when status === 'error'.
 */
export interface EmptyStateError {
  /** Optional error heading override. */
  title?: string;
  /** Human-readable description of what went wrong. */
  message: string;
  /** Optional diagnostic code displayed in a monospace tag. */
  code?: string;
  /** Label for the retry action button (defaults to "Try again"). */
  retryLabel?: string;
  /** Callback triggered when the user clicks Retry. */
  onRetry?: () => void;
}

/**
 * Core typed props for the standalone reusable EmptyState component.
 */
export interface EmptyStateProps {
  /** Contextual module preset for default illustration and tone mapping. */
  module?: EmptyStateModule;
  /** Lifecycle status: empty, loading skeleton, recoverable error, or invalid input. */
  status?: EmptyStateStatus;
  /** Layout variant controlling padding, border, and alignment. */
  variant?: EmptyStateVariant;
  /** Accent color token. Defaults to a module-appropriate tone when omitted. */
  tone?: EmptyStateTone;
  /** Primary heading explaining why the view is empty or what happened. */
  title: string;
  /** Supporting copy guiding the user toward the next step. */
  description: string;
  /** Custom SVG or visual element. Falls back to the contextual module illustration. */
  illustration?: ReactNode;
  /** Optional pill badge shown above the title (e.g., "0 unread", "Trial active"). */
  badge?: string;
  /** Primary call-to-action button. */
  primaryAction?: EmptyStateAction;
  /** Secondary call-to-action button. */
  secondaryAction?: EmptyStateAction;
  /** Optional list of quick suggestion chips below the actions. */
  suggestions?: readonly EmptyStateSuggestion[];
  /** Error metadata used when status === 'error'. */
  error?: EmptyStateError | null;
  /** Accessible status text announced while status === 'loading'. */
  loadingLabel?: string;
  /** Explanation shown when status === 'invalid' or when required inputs are malformed. */
  invalidReason?: string;
  /** Optional keyboard navigation / shortcut hint shown in the footer. */
  keyboardHint?: string;
  /** Optional extra interactive slot rendered beneath actions (e.g., inline invite input). */
  children?: ReactNode;
  /** Additional CSS classes applied to the root container. */
  className?: string;
  /** Accessible region label override. */
  ariaLabel?: string;
  /** Optional data-testid for automated tests. */
  testId?: string;
}

/**
 * Typed props for EmptyStateBoundary<T>, a convenience wrapper that switches
 * automatically between loading, error, invalid, empty, and populated views.
 */
export interface EmptyStateBoundaryProps<T> {
  /** Data array to inspect; null/undefined/empty triggers the empty state. */
  items: readonly T[] | null | undefined;
  /** When true, renders the loading skeleton state. */
  isLoading?: boolean;
  /** Non-null error switches the boundary into the error state. */
  error?: EmptyStateError | string | null;
  /** Optional validator returning an error message if items/input are invalid. */
  validate?: (items: readonly T[] | null | undefined) => string | null;
  /** Props forwarded to EmptyState when data is not populated. */
  emptyState: Omit<EmptyStateProps, 'status' | 'error' | 'invalidReason'>;
  /** Render prop invoked only when items are valid and non-empty. */
  children: (items: readonly T[]) => ReactNode;
}
