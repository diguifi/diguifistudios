import { useEffect, useState } from 'react';
import { apiClient } from '../../shared/api/client';
import { OrderActions } from './OrderActions';
import type { Order } from './types';

const statusLabel: Record<string, string> = {
  pending: 'Pending',
  paid: 'Paid',
  failed: 'Failed',
  expired: 'Expired',
  refunded: 'Refunded'
};

function formatPrice(amount: number, currency: string) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency }).format(amount);
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium' }).format(new Date(iso));
}

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(false);
    apiClient.get<Order[]>('/api/orders')
      .then(data => { if (active) setOrders(data); })
      .catch(() => { if (active) setLoadError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [loadAttempt]);

  return (
    <div className="page-stack orders-page">
      <section className="section-heading">
        <h1>My Orders</h1>
      </section>

      {loadError ? (
        <div className="load-error" role="alert">
          <p>We couldn’t load your orders. Please try again.</p>
          <button className="ghost-button" type="button" onClick={() => setLoadAttempt(value => value + 1)}>Try again</button>
        </div>
      ) : loading ? (
        <div className="orders-list">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className="order-row">
              <div className="order-info">
                <div className="skeleton skeleton-text" />
                <div className="skeleton skeleton-text skeleton-text--short" style={{ marginTop: 6 }} />
              </div>
              <div className="order-meta">
                <div className="skeleton skeleton-text skeleton-text--short" />
                <div className="skeleton skeleton-price" />
              </div>
              <div className="skeleton skeleton-btn" />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>No orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-row">
              <div className="order-info">
                <span className="order-product">{order.productName}</span>
                <span className="order-date">{formatDate(order.createdAt)}</span>
              </div>
              <div className="order-meta">
                <span className={`order-status order-status--${order.status}`}>
                  {statusLabel[order.status] ?? order.status}
                </span>
                {order.cancelAtPeriodEnd && (
                  <span className="order-status order-status--cancelling">Cancels at period end</span>
                )}
                <span className="order-amount">{formatPrice(order.amount, order.currency)}</span>
              </div>
              <OrderActions order={order} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
