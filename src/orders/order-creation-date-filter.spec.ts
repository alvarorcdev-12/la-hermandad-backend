import { afterEach, describe, expect, it, vi } from 'vitest';
import { orderCreationDateFilter } from './order-creation-date-filter.js';

describe('order creation days in Bolivia', () => {
  afterEach(() => vi.useRealTimers());

  it.each([
    ['2026-01-01T03:30:00Z', '2025-12-31', '2026-01-01'],
    ['2026-01-01T04:00:00Z', '2026-01-01', '2026-01-02'],
    ['2026-01-01T04:30:00Z', '2026-01-01', '2026-01-02'],
  ])('selects the local day at %s', (instant, from, until) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(instant));
    expect(orderCreationDateFilter()).toEqual({
      createdAt: {
        gte: new Date(from + 'T04:00Z'),
        lt: new Date(until + 'T04:00Z'),
      },
    });
  });

  it.each([
    ['2025-12-31', '2026-01-01'],
    ['2026-01-01T03:30:00Z', '2026-01-01T00:30:00-04:00'],
    ['2025-12-31T23:30:00', '2026-01-01T00:30:00'],
  ])('includes both selected calendar days (%s to %s)', (start, end) => {
    expect(orderCreationDateFilter(start, end)).toEqual({
      createdAt: {
        gte: new Date('2025-12-31T04:00Z'),
        lt: new Date('2026-01-02T04:00Z'),
      },
    });
  });

  it('preserves open-ended ranges', () => {
    expect(orderCreationDateFilter('2026-01-01')).toEqual({
      createdAt: { gte: new Date('2026-01-01T04:00Z') },
    });
    expect(orderCreationDateFilter(undefined, '2026-01-01')).toEqual({
      createdAt: { lt: new Date('2026-01-02T04:00Z') },
    });
  });
});
