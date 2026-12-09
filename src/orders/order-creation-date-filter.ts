import type { DateTimeFilter } from '../generated/prisma/models.js';

const boliviaDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/La_Paz',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function startOfBoliviaDay(value: string): Date {
  // Offset-bearing timestamps identify an instant. Unzoned inputs name a local day.
  const day =
    /[T ]/i.test(value) && /(?:Z|[+-]\d{2}:?\d{2})$/i.test(value)
      ? boliviaDay.format(new Date(value))
      : value.slice(0, 10);
  return new Date(day + 'T00:00:00-04:00');
}

export function orderCreationDateFilter(startDate?: string, endDate?: string) {
  const dateFilter: DateTimeFilter<'Order'> = {};

  if (!startDate && !endDate) {
    startDate = endDate = boliviaDay.format(new Date());
  }
  if (startDate) dateFilter.gte = startOfBoliviaDay(startDate);
  if (endDate) {
    const nextDay = startOfBoliviaDay(endDate);
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);
    dateFilter.lt = nextDay;
  }
  return { createdAt: dateFilter };
}
