import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import * as apiModule from '../../shared/api/client';
import { OrdersPage } from './OrdersPage';
import type { Order } from './types';

const orders: Order[] = [
  {
    id: 'order-1',
    productName: 'Supporter Pack',
    productCategory: 'subscription',
    bundleType: null,
    status: 'paid',
    amount: 100,
    currency: 'BRL',
    createdAt: '2024-06-15T10:00:00Z',
    paidAt: '2024-06-15T10:01:00Z',
    cancelAtPeriodEnd: false
  },
  {
    id: 'order-2',
    productName: 'Bundle Deal',
    productCategory: 'bundle',
    bundleType: 'gamenotion',
    status: 'pending',
    amount: 50,
    currency: 'BRL',
    createdAt: '2024-07-01T08:00:00Z',
    paidAt: null,
    cancelAtPeriodEnd: false
  }
];

describe('OrdersPage', () => {
  it('shows loading state initially', () => {
    vi.spyOn(apiModule.apiClient, 'get').mockReturnValue(new Promise(() => {}));
    render(<OrdersPage />);
    expect(document.querySelectorAll('.skeleton').length).toBeGreaterThan(0);
  });

  it('shows empty state when no orders', async () => {
    vi.spyOn(apiModule.apiClient, 'get').mockResolvedValue([]);
    render(<OrdersPage />);
    expect(await screen.findByText('No orders yet.')).toBeInTheDocument();
  });

  it('renders order product names', async () => {
    vi.spyOn(apiModule.apiClient, 'get').mockResolvedValue(orders);
    render(<OrdersPage />);
    expect(await screen.findByText('Supporter Pack')).toBeInTheDocument();
    expect(screen.getByText('Bundle Deal')).toBeInTheDocument();
  });

  it('renders status labels', async () => {
    vi.spyOn(apiModule.apiClient, 'get').mockResolvedValue(orders);
    render(<OrdersPage />);
    await screen.findByText('Paid');
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('renders unknown status as-is', async () => {
    const withUnknown: Order[] = [
      { ...orders[0]!, status: 'refunded' }
    ];
    vi.spyOn(apiModule.apiClient, 'get').mockResolvedValue(withUnknown);
    render(<OrdersPage />);
    expect(await screen.findByText('Refunded')).toBeInTheDocument();
  });

  it('distinguishes a load failure from an empty order list and allows retry', async () => {
    const user = userEvent.setup();
    vi.spyOn(apiModule.apiClient, 'get')
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(orders);
    render(<OrdersPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('couldn’t load your orders');
    expect(screen.queryByText('No orders yet.')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Supporter Pack')).toBeInTheDocument();
  });
});
