import { test, expect } from '@playwright/test';

const LIMIT = 100000;

function canTransfer(alreadySent: number, amount: number): boolean {
  if (amount <= 0) return false;
  return alreadySent + amount <= LIMIT;
}

const cases = [
  { name: 'below the limit', sent: 99000, amount: 999, expected: true },
  { name: 'exactly the limit', sent: 99000, amount: 1000, expected: true },
  { name: 'above the limit', sent: 99000, amount: 1001, expected: false },
  { name: 'zero amount', sent: 0, amount: 0, expected: false },
  { name: 'negative amount', sent: 0, amount: -1, expected: false },
];

for (const c of cases) {
  test(`transfer ${c.name}`, () => {
    expect(canTransfer(c.sent, c.amount)).toBe(c.expected);
  });
}