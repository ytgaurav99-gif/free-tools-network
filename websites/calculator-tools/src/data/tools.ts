export interface CalcToolDef {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  icon: string;
}

export const CALC_TOOLS: CalcToolDef[] = [
  { slug: 'age-calculator', path: '/age-calculator', title: 'Age Calculator', shortTitle: 'Age', description: 'Find exact age in years, months, days, and total days lived.', badge: 'Everyday', icon: '🎂' },
  { slug: 'percentage-calculator', path: '/percentage-calculator', title: 'Percentage Calculator', shortTitle: 'Percentage', description: 'Calculate X% of Y, percentage change, and ratios.', badge: 'Math', icon: '%' },
  { slug: 'gst-calculator', path: '/gst-calculator', title: 'GST Calculator', shortTitle: 'GST', description: 'Add or extract GST (5%, 12%, 18%, 28% or custom) with CGST/SGST split.', badge: 'Tax', icon: '🧾' },
  { slug: 'discount-calculator', path: '/discount-calculator', title: 'Discount Calculator', shortTitle: 'Discount', description: 'Compute sale price and total savings from list price and discount %.', badge: 'Shopping', icon: '🏷️' },
  { slug: 'emi-calculator', path: '/emi-calculator', title: 'EMI Calculator', shortTitle: 'EMI', description: 'Calculate monthly EMI, total interest, and total loan repayment.', badge: 'Finance', icon: '🏦' },
  { slug: 'loan-calculator', path: '/loan-calculator', title: 'Loan Calculator', shortTitle: 'Loan', description: 'Compare principal vs. interest breakdown across loan tenures.', badge: 'Finance', icon: '💳' },
  { slug: 'bmi-calculator', path: '/bmi-calculator', title: 'BMI Calculator', shortTitle: 'BMI', description: 'Check Body Mass Index and WHO weight category from height and weight.', badge: 'Health', icon: '⚖️' },
  { slug: 'profit-loss-calculator', path: '/profit-loss-calculator', title: 'Profit and Loss Calculator', shortTitle: 'Profit/Loss', description: 'Determine net profit, loss, and margin % from cost and selling price.', badge: 'Business', icon: '📈' },
  { slug: 'salary-calculator', path: '/salary-calculator', title: 'Salary Calculator', shortTitle: 'Salary', description: 'Break down annual CTC into monthly gross, deductions, and take-home pay.', badge: 'Payroll', icon: '💼' }
];
