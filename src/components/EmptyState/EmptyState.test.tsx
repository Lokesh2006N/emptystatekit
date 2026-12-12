import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmptyState, EmptyStateBoundary } from './index';
import type { EmptyStateModule } from './types';

describe('EmptyState standalone component', () => {
  it('renders contextual empty states for all five modules', () => {
    const modules: Exclude<EmptyStateModule, 'custom'>[] = [
      'inbox',
      'analytics',
      'search',
      'team',
      'billing',
    ];

    for (const mod of modules) {
      const { unmount } = render(
        <EmptyState
          module={mod}
          badge={`${mod}-badge`}
          title={`Empty ${mod}`}
          description={`Description for ${mod}`}
          testId={`empty-${mod}`}
        />
      );

      const region = screen.getByTestId(`empty-${mod}`);
      expect(region).toHaveAttribute('role', 'status');
      expect(screen.getByText(`Empty ${mod}`)).toBeInTheDocument();
      expect(screen.getByText(`${mod}-badge`)).toBeInTheDocument();
      unmount();
    }
  });

  it('renders accessible loading skeleton with aria-busy', () => {
    render(
      <EmptyState
        module="analytics"
        status="loading"
        title="Ignored while loading"
        description="Ignored while loading"
        loadingLabel="Fetching telemetry…"
        testId="loading-state"
      />
    );

    const region = screen.getByTestId('loading-state');
    expect(region).toHaveAttribute('role', 'status');
    expect(region).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByText('Fetching telemetry…')).toBeInTheDocument();
  });

  it('renders recoverable error state and fires retry callback on keyboard activation', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    render(
      <EmptyState
        module="billing"
        status="error"
        title="Billing"
        description="Billing description"
        error={{
          title: 'Ledger unavailable',
          message: 'Simulated timeout',
          code: 'ERR_504',
          retryLabel: 'Retry sync',
          onRetry,
        }}
      />
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('ERR_504')).toBeInTheDocument();

    const retryBtn = screen.getByRole('button', { name: /retry sync/i });
    retryBtn.focus();
    expect(retryBtn).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('handles empty or whitespace required props gracefully without console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <EmptyState
        module="search"
        title="   "
        description=""
      />
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(
      screen.getByText(/Invalid EmptyState configuration/i)
    ).toBeInTheDocument();
    expect(errorSpy).not.toHaveBeenCalled();

    errorSpy.mockRestore();
  });

  it('activates primary action and suggestion chips via keyboard', async () => {
    const user = userEvent.setup();
    const onPrimary = vi.fn();
    const onSuggestion = vi.fn();

    render(
      <EmptyState
        module="search"
        title="No matches"
        description="Reset filters to continue."
        primaryAction={{ label: 'Reset filters', onClick: onPrimary }}
        suggestions={[{ id: 's1', label: 'status:active', onSelect: onSuggestion }]}
      />
    );

    await user.tab();
    const primaryBtn = screen.getByRole('button', { name: /reset filters/i });
    expect(primaryBtn).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onPrimary).toHaveBeenCalledTimes(1);

    await user.tab();
    const chipBtn = screen.getByRole('button', { name: 'status:active' });
    expect(chipBtn).toHaveFocus();
    await user.keyboard(' ');
    expect(onSuggestion).toHaveBeenCalledTimes(1);
  });
});

describe('EmptyStateBoundary wrapper', () => {
  it('renders empty state for null, undefined, or empty arrays and renders children when populated', () => {
    const { rerender } = render(
      <EmptyStateBoundary
        items={null}
        emptyState={{
          module: 'inbox',
          title: 'Inbox empty',
          description: 'Nothing here.',
        }}
      >
        {(items) => <div>Items: {items.length}</div>}
      </EmptyStateBoundary>
    );

    expect(screen.getByText('Inbox empty')).toBeInTheDocument();

    rerender(
      <EmptyStateBoundary
        items={['a', 'b']}
        emptyState={{
          module: 'inbox',
          title: 'Inbox empty',
          description: 'Nothing here.',
        }}
      >
        {(items) => <div>Items: {items.length}</div>}
      </EmptyStateBoundary>
    );

    expect(screen.getByText('Items: 2')).toBeInTheDocument();
  });

  it('renders invalid state when validate returns an error string', () => {
    render(
      <EmptyStateBoundary
        items={[]}
        validate={() => 'Negative date range supplied.'}
        emptyState={{
          module: 'analytics',
          title: 'Analytics',
          description: 'No metrics.',
        }}
      >
        {() => <div>Populated</div>}
      </EmptyStateBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Negative date range supplied.')).toBeInTheDocument();
  });
});
