import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

describe('App', () => {
  beforeEach(() => {
    global.fetch = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          {
            id: 'gid://shopify/Product/1',
            title: 'Classic Tee',
            handle: 'classic-tee',
            status: 'ACTIVE',
            updatedAt: '2026-04-20T01:02:03Z',
            badgeLabel: 'Featured',
          },
        ],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ badgeLabel: 'Limited' }),
      }) as unknown as typeof fetch;
  });

  it('shows loaded products and saves only the active product row', async () => {
    render(<App />);

    expect(await screen.findByText('Classic Tee')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Featured')).toBeInTheDocument();

    const input = screen.getByLabelText('Badge label for Classic Tee');
    await userEvent.clear(input);
    await userEvent.type(input, 'Limited');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText('Saved')).toBeInTheDocument();

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2);
    });
  });
});
