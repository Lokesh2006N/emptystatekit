import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Empty State Kit Prototype App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('switches between all five contextual modules and supports All 5 Modules gallery without console errors', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();

    render(<App />);

    expect(screen.getByText('Your triage queue is clear')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Analytics & Telemetry/i }));
    expect(
      screen.getByText('No telemetry recorded for this window')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Search & Discovery/i }));
    expect(
      screen.getByText('No workspace records match your query')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Team & Permissions/i }));
    expect(
      screen.getByText('Invite teammates to collaborate')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Billing & Invoices/i }));
    expect(screen.getByText('No invoices generated yet')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /All 5 Modules/i }));
    expect(
      screen.getByText(/Five Contextual Empty States — Vespera Ops/i)
    ).toBeInTheDocument();
    expect(screen.getByText('Your triage queue is clear')).toBeInTheDocument();
    expect(screen.getByText('No invoices generated yet')).toBeInTheDocument();

    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('loads sample data on interaction and handles empty/invalid inputs cleanly', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();

    render(<App />);

    // Inbox: load sample threads -> resolves loading -> renders sample thread -> clear queue returns to empty
    await user.click(screen.getByRole('button', { name: /Load sample threads/i }));
    await waitFor(
      () => {
        expect(
          screen.getByText('Webhook retry queue stabilized below 120ms')
        ).toBeInTheDocument();
      },
      { timeout: 1500 }
    );

    await user.click(screen.getByRole('button', { name: /Clear queue/i }));
    expect(screen.getByText('Your triage queue is clear')).toBeInTheDocument();

    // Search: invalid query syntax triggers invalid state, reset recovers
    await user.click(screen.getByRole('button', { name: /Search & Discovery/i }));
    const searchInput = screen.getByLabelText(/Search workspace records/i);
    await user.clear(searchInput);
    await user.type(searchInput, '***');
    expect(screen.getByText(/Unsupported wildcard sequence/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reset filters & load all/i }));
    expect(screen.getByText('Design System Token Spec v3')).toBeInTheDocument();

    // Team: invalid email shows validation alert, valid email adds collaborator
    await user.click(screen.getByRole('button', { name: /Team & Permissions/i }));
    const emailInput = screen.getByLabelText(/Teammate email address/i);
    await user.type(emailInput, 'not-valid');
    await user.click(screen.getByRole('button', { name: /^Invite$/i }));
    expect(screen.getByText(/not a valid email format/i)).toBeInTheDocument();

    await user.clear(emailInput);
    await user.type(emailInput, 'alex.chen@vespera.sim');
    await user.click(screen.getByRole('button', { name: /^Invite$/i }));
    expect(screen.getByText('alex.chen@vespera.sim · Invite sent')).toBeInTheDocument();

    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('reuses the EmptyState kit seamlessly with the second dataset (Helios Commerce)', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: /Dataset B · E-Commerce/i }));
    expect(
      screen.getByText('No open customer support tickets')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Load buyer tickets/i }));
    await waitFor(
      () => {
        expect(
          screen.getByText('Address correction before courier pickup')
        ).toBeInTheDocument();
      },
      { timeout: 1500 }
    );

    expect(errorSpy).not.toHaveBeenCalled();
  });
});
