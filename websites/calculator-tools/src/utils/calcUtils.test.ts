import { describe, expect, it } from 'vitest';
import {
  calculateAge,
  calculateBmi,
  calculateEmi,
  calculateGst,
  calculateProfitLoss,
  calculateSalary
} from './calcUtils';

describe('calcUtils', () => {
  it('computes age accurately', () => {
    const res = calculateAge('2000-01-01', '2026-01-01');
    expect(res?.years).toBe(26);
    expect(res?.months).toBe(0);
    expect(res?.days).toBe(0);
  });

  it('computes GST add and remove', () => {
    const added = calculateGst(1000, 18, 'add');
    expect(added.gst).toBe(180);
    expect(added.total).toBe(1180);
    const removed = calculateGst(1180, 18, 'remove');
    expect(Math.round(removed.base)).toBe(1000);
  });

  it('computes EMI, BMI, Profit/Loss, and Salary', () => {
    const emi = calculateEmi(100000, 12, 12);
    expect(Math.round(emi.emi)).toBe(8885);

    const bmi = calculateBmi(70, 175);
    expect(bmi?.category).toBe('Normal weight');

    const pl = calculateProfitLoss(500, 650);
    expect(pl.type).toBe('Profit');
    expect(pl.percentage).toBe(30);

    const sal = calculateSalary(1200000, 10, 5);
    expect(sal.monthlyNet).toBe(85000);
  });
});
