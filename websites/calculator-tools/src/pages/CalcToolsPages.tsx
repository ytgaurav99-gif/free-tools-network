import React, { useState } from 'react';
import { ToolPageLayout } from '@ftn/common-components';
import { SITE_CONFIG } from '../config/site';
import { CALC_TOOLS } from '../data/tools';
import {
  calculateAge,
  calculateBmi,
  calculateEmi,
  calculateGst,
  calculateProfitLoss,
  calculateSalary
} from '../utils/calcUtils';

type NavProps = { onNavigate: (path: string) => void };
const related = (slugs: string[]) => CALC_TOOLS.filter((t) => slugs.includes(t.slug));

export const AgeCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const today = new Date().toISOString().split('T')[0];
  const [dob, setDob] = useState('1998-05-15');
  const [target, setTarget] = useState(today);
  const res = calculateAge(dob, target);
  return (
    <ToolPageLayout
      seo={{ title: `Age Calculator Online | ${SITE_CONFIG.siteName}`, description: 'Calculate exact age in years, months, days, and total days lived.', siteUrl: SITE_CONFIG.siteUrl, path: '/age-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Age Calculator"
      intro="Find your exact chronological age in years, months, and days between any two dates."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Age Calculator', path: '/age-calculator' }]}
      howToUse={['Select your Date of Birth.', 'Optionally change the target date.', 'View your exact age breakdown.']}
      examples={[{ title: 'Exact Age', input: 'DOB: 1998-05-15', output: 'Years, months, days & total days' }]}
      faqs={[{ question: 'Does it account for leap years?', answer: 'Yes, calendar month lengths and leap years are handled automatically.' }]}
      relatedTools={related(['bmi-calculator', 'percentage-calculator', 'salary-calculator'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Date of Birth</label><input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Age at Date</label><input type="date" value={target} onChange={(e) => setTarget(e.target.value)} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
      </div>
      {res ? (
        <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4 text-sm">
          <p className="text-lg font-bold text-[var(--ftn-accent)]">{res.years} years, {res.months} months, {res.days} days</p>
          <p className="mt-1 text-[var(--ftn-muted)]">Total days: {res.totalDays.toLocaleString()}</p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-red-600">Date of birth must be earlier than target date.</p>
      )}
    </ToolPageLayout>
  );
};

export const PercentageCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [pct, setPct] = useState(15);
  const [total, setTotal] = useState(200);
  const result = (pct / 100) * total;
  return (
    <ToolPageLayout
      seo={{ title: `Percentage Calculator Online | ${SITE_CONFIG.siteName}`, description: 'Calculate X% of Y and percentage ratios instantly.', siteUrl: SITE_CONFIG.siteUrl, path: '/percentage-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Percentage Calculator"
      intro="Quickly compute percentages of any number for exams, tips, taxes, and discounts."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Percentage Calculator', path: '/percentage-calculator' }]}
      howToUse={['Enter the percentage value.', 'Enter the base number.', 'View the calculated result immediately.']}
      examples={[{ title: '15% Tip', input: '15% of 200', output: '30' }]}
      faqs={[{ question: 'How is X% of Y calculated?', answer: 'Formula: (X / 100) × Y.' }]}
      relatedTools={related(['discount-calculator', 'gst-calculator', 'profit-loss-calculator'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Percentage (%)</label><input type="number" value={pct} onChange={(e) => setPct(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Of Number</label><input type="number" value={total} onChange={(e) => setTotal(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
      </div>
      <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4">
        <span className="text-xs text-[var(--ftn-muted)]">Result:</span>
        <p className="text-2xl font-bold text-[var(--ftn-accent)]">{result.toLocaleString(undefined, { maximumFractionDigits: 4 })}</p>
      </div>
    </ToolPageLayout>
  );
};

export const GstCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [amount, setAmount] = useState(1000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const res = calculateGst(amount, rate, mode);
  return (
    <ToolPageLayout
      seo={{ title: `GST Calculator Online | ${SITE_CONFIG.siteName}`, description: 'Add or remove GST (5%, 12%, 18%, 28%) with CGST and SGST breakdown.', siteUrl: SITE_CONFIG.siteUrl, path: '/gst-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="GST Calculator"
      intro="Calculate GST-inclusive or GST-exclusive amounts with automatic CGST and SGST split."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'GST Calculator', path: '/gst-calculator' }]}
      howToUse={['Enter the amount.', 'Select GST rate (5%, 12%, 18%, 28%).', 'Choose Add GST or Remove GST.']}
      examples={[{ title: '18% GST on 1,000', input: '1000 + 18% GST', output: 'GST: 180 (CGST 90 + SGST 90), Total: 1180' }]}
      faqs={[{ question: 'How is CGST/SGST split?', answer: 'Each equals half (50%) of the total GST amount.' }]}
      relatedTools={related(['discount-calculator', 'percentage-calculator', 'profit-loss-calculator'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Amount</label><input type="number" min={0} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">GST Rate (%)</label><select value={rate} onChange={(e) => setRate(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm"><option value={5}>5%</option><option value={12}>12%</option><option value={18}>18%</option><option value={28}>28%</option></select></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Mode</label><select value={mode} onChange={(e) => setMode(e.target.value as 'add' | 'remove')} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm"><option value="add">Add GST (+)</option><option value="remove">Remove GST (-)</option></select></div>
      </div>
      <div className="mt-4 grid gap-3 rounded-xl bg-[var(--ftn-surface-alt)] p-4 text-sm sm:grid-cols-3">
        <div><span className="text-xs text-[var(--ftn-muted)]">Base Amount</span><div className="text-lg font-bold">{res.base.toFixed(2)}</div></div>
        <div><span className="text-xs text-[var(--ftn-muted)]">Total GST (CGST {(res.gst / 2).toFixed(2)} + SGST {(res.gst / 2).toFixed(2)})</span><div className="text-lg font-bold text-[var(--ftn-accent)]">{res.gst.toFixed(2)}</div></div>
        <div><span className="text-xs text-[var(--ftn-muted)]">Final Total</span><div className="text-lg font-bold">{res.total.toFixed(2)}</div></div>
      </div>
    </ToolPageLayout>
  );
};

export const DiscountCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [price, setPrice] = useState(1500);
  const [discount, setDiscount] = useState(20);
  const savings = (Math.max(0, price) * Math.min(100, Math.max(0, discount))) / 100;
  const finalPrice = Math.max(0, price) - savings;
  return (
    <ToolPageLayout
      seo={{ title: `Discount Calculator Online | ${SITE_CONFIG.siteName}`, description: 'Compute sale price and total savings from original price and discount %.', siteUrl: SITE_CONFIG.siteUrl, path: '/discount-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Discount Calculator"
      intro="Find the final sale price and exact money saved during sales and promotions."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Discount Calculator', path: '/discount-calculator' }]}
      howToUse={['Enter the original list price.', 'Enter the discount percentage.', 'See final price and savings immediately.']}
      examples={[{ title: '20% Off Sale', input: 'Price: 1500, Discount: 20%', output: 'Final: 1200 (You save 300)' }]}
      faqs={[{ question: 'How do I calculate double discounts?', answer: 'Apply the second discount percentage to the first discounted final price.' }]}
      relatedTools={related(['percentage-calculator', 'gst-calculator', 'profit-loss-calculator'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Original Price</label><input type="number" min={0} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Discount (%)</label><input type="number" min={0} max={100} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
      </div>
      <div className="mt-4 grid gap-3 rounded-xl bg-[var(--ftn-surface-alt)] p-4 sm:grid-cols-2">
        <div><span className="text-xs text-[var(--ftn-muted)]">Final Price</span><div className="text-2xl font-bold text-[var(--ftn-accent)]">{finalPrice.toFixed(2)}</div></div>
        <div><span className="text-xs text-[var(--ftn-muted)]">You Save</span><div className="text-2xl font-bold">{savings.toFixed(2)}</div></div>
      </div>
    </ToolPageLayout>
  );
};

const LoanEmiWorkspace: React.FC = () => {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(9.5);
  const [months, setMonths] = useState(36);
  const res = calculateEmi(principal, rate, months);
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Loan Amount</label><input type="number" min={1} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Annual Interest (%)</label><input type="number" min={0} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Tenure (Months)</label><input type="number" min={1} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
      </div>
      <div className="mt-4 grid gap-3 rounded-xl bg-[var(--ftn-surface-alt)] p-4 sm:grid-cols-3">
        <div><span className="text-xs text-[var(--ftn-muted)]">Monthly EMI</span><div className="text-xl font-bold text-[var(--ftn-accent)]">{res.emi.toFixed(2)}</div></div>
        <div><span className="text-xs text-[var(--ftn-muted)]">Total Interest</span><div className="text-xl font-bold">{res.totalInterest.toFixed(2)}</div></div>
        <div><span className="text-xs text-[var(--ftn-muted)]">Total Repayment</span><div className="text-xl font-bold">{res.totalPayment.toFixed(2)}</div></div>
      </div>
    </div>
  );
};

export const EmiCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => (
  <ToolPageLayout
    seo={{ title: `EMI Calculator Online | ${SITE_CONFIG.siteName}`, description: 'Calculate monthly EMI, total interest, and total loan payment.', siteUrl: SITE_CONFIG.siteUrl, path: '/emi-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
    heading="EMI Calculator"
    intro="Plan home, car, or personal loans by calculating exact monthly EMI and interest outgo."
    breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'EMI Calculator', path: '/emi-calculator' }]}
    howToUse={['Enter loan principal.', 'Set annual interest rate and tenure in months.', 'Review monthly EMI and total interest.']}
    examples={[{ title: 'Car Loan', input: '5,00,000 at 9.5% for 36 months', output: 'Monthly EMI: 16,016.47' }]}
    faqs={[{ question: 'What formula is used?', answer: 'Standard reducing-balance EMI formula: P × r × (1+r)^n / ((1+r)^n - 1).' }]}
    relatedTools={related(['loan-calculator', 'salary-calculator', 'percentage-calculator'])}
    onNavigate={onNavigate}
  >
    <LoanEmiWorkspace />
  </ToolPageLayout>
);

export const LoanCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => (
  <ToolPageLayout
    seo={{ title: `Loan Calculator Online | ${SITE_CONFIG.siteName}`, description: 'Estimate loan monthly payments, interest cost, and total repayment.', siteUrl: SITE_CONFIG.siteUrl, path: '/loan-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
    heading="Loan Calculator"
    intro="Compare loan tenures and interest rates to see total borrowing cost before applying."
    breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Loan Calculator', path: '/loan-calculator' }]}
    howToUse={['Enter loan amount, annual rate, and months.', 'Compare total interest vs. principal.']}
    examples={[{ title: 'Personal Loan', input: '1,00,000 at 12% for 12 months', output: 'Monthly: 8,884.88, Interest: 6,618.55' }]}
    faqs={[{ question: 'How can I reduce total interest?', answer: 'Choose a shorter loan tenure or make prepayments when possible.' }]}
    relatedTools={related(['emi-calculator', 'salary-calculator', 'gst-calculator'])}
    onNavigate={onNavigate}
  >
    <LoanEmiWorkspace />
  </ToolPageLayout>
);

export const BmiCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const res = calculateBmi(weight, height);
  return (
    <ToolPageLayout
      seo={{ title: `BMI Calculator Online | ${SITE_CONFIG.siteName}`, description: 'Calculate Body Mass Index (BMI) and weight category from height and weight.', siteUrl: SITE_CONFIG.siteUrl, path: '/bmi-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="BMI Calculator"
      intro="Check your Body Mass Index (BMI) using metric height (cm) and weight (kg)."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'BMI Calculator', path: '/bmi-calculator' }]}
      howToUse={['Enter weight in kilograms.', 'Enter height in centimeters.', 'View your BMI score and category.']}
      examples={[{ title: 'Adult Metric Check', input: '70 kg, 175 cm', output: 'BMI: 22.9 (Normal weight)' }]}
      faqs={[{ question: 'What is a normal BMI range?', answer: '18.5 to 24.9 according to standard WHO adult guidelines.' }]}
      relatedTools={related(['age-calculator', 'percentage-calculator', 'salary-calculator'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Weight (kg)</label><input type="number" min={1} value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Height (cm)</label><input type="number" min={1} value={height} onChange={(e) => setHeight(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
      </div>
      {res && (
        <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4">
          <div className="text-2xl font-bold text-[var(--ftn-accent)]">BMI: {res.bmi.toFixed(1)}</div>
          <div className="text-sm font-medium text-[var(--ftn-text)]">Category: {res.category}</div>
        </div>
      )}
    </ToolPageLayout>
  );
};

export const ProfitLossCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [cost, setCost] = useState(500);
  const [sell, setSell] = useState(650);
  const res = calculateProfitLoss(cost, sell);
  return (
    <ToolPageLayout
      seo={{ title: `Profit and Loss Calculator | ${SITE_CONFIG.siteName}`, description: 'Calculate net profit, loss, and percentage margin from cost and selling price.', siteUrl: SITE_CONFIG.siteUrl, path: '/profit-loss-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Profit and Loss Calculator"
      intro="Instantly determine net profit or loss and percentage margin on any product or trade."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Profit & Loss', path: '/profit-loss-calculator' }]}
      howToUse={['Enter Cost Price.', 'Enter Selling Price.', 'View Profit/Loss amount and percentage.']}
      examples={[{ title: 'Retail Margin', input: 'Cost: 500, Sell: 650', output: 'Profit: 150 (30.00%)' }]}
      faqs={[{ question: 'How is profit % computed?', answer: '(Selling Price - Cost Price) / Cost Price × 100.' }]}
      relatedTools={related(['gst-calculator', 'discount-calculator', 'percentage-calculator'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Cost Price</label><input type="number" min={0} value={cost} onChange={(e) => setCost(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Selling Price</label><input type="number" min={0} value={sell} onChange={(e) => setSell(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
      </div>
      <div className="mt-4 rounded-xl bg-[var(--ftn-surface-alt)] p-4">
        <span className="text-xs text-[var(--ftn-muted)]">{res.type}</span>
        <div className="text-2xl font-bold text-[var(--ftn-accent)]">{res.amount.toFixed(2)} ({res.percentage.toFixed(2)}%)</div>
      </div>
    </ToolPageLayout>
  );
};

export const SalaryCalculatorPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [ctc, setCtc] = useState(1200000);
  const [taxPct, setTaxPct] = useState(10);
  const [pfPct, setPfPct] = useState(5);
  const res = calculateSalary(ctc, taxPct, pfPct);
  return (
    <ToolPageLayout
      seo={{ title: `Salary Calculator (CTC to Take-Home) | ${SITE_CONFIG.siteName}`, description: 'Estimate monthly gross and net take-home salary from annual CTC.', siteUrl: SITE_CONFIG.siteUrl, path: '/salary-calculator', siteName: SITE_CONFIG.siteName, gscVerification: SITE_CONFIG.gscVerification }}
      heading="Salary Calculator"
      intro="Convert annual CTC into monthly gross pay, deductions, and estimated take-home salary."
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Salary Calculator', path: '/salary-calculator' }]}
      howToUse={['Enter Annual CTC.', 'Adjust estimated tax % and PF/retirement %.', 'View monthly take-home pay.']}
      examples={[{ title: '12 Lakh CTC', input: '1,200,000/yr, 10% tax, 5% PF', output: 'Monthly Take-Home: 85,000' }]}
      faqs={[{ question: 'Is this an estimate?', answer: 'Yes, actual payroll varies by local tax slabs and employer allowances.' }]}
      relatedTools={related(['emi-calculator', 'gst-calculator', 'percentage-calculator'])}
      onNavigate={onNavigate}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Annual CTC</label><input type="number" min={0} value={ctc} onChange={(e) => setCtc(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">Tax Deduction (%)</label><input type="number" min={0} max={60} value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-semibold text-[var(--ftn-muted)]">PF / Retirement (%)</label><input type="number" min={0} max={30} value={pfPct} onChange={(e) => setPfPct(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-[var(--ftn-border)] bg-[var(--ftn-surface)] px-3 py-2 text-sm" /></div>
      </div>
      <div className="mt-4 grid gap-3 rounded-xl bg-[var(--ftn-surface-alt)] p-4 sm:grid-cols-3">
        <div><span className="text-xs text-[var(--ftn-muted)]">Monthly Gross</span><div className="text-lg font-bold">{res.monthlyGross.toFixed(2)}</div></div>
        <div><span className="text-xs text-[var(--ftn-muted)]">Deductions</span><div className="text-lg font-bold">{(res.monthlyTax + res.monthlyPf).toFixed(2)}</div></div>
        <div><span className="text-xs text-[var(--ftn-muted)]">Monthly Take-Home</span><div className="text-lg font-bold text-[var(--ftn-accent)]">{res.monthlyNet.toFixed(2)}</div></div>
      </div>
    </ToolPageLayout>
  );
};
