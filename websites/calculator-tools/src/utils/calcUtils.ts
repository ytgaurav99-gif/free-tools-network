export function calculateAge(birthDateStr: string, targetDateStr: string) {
  const dob = new Date(birthDateStr);
  const target = new Date(targetDateStr);
  if (Number.isNaN(dob.getTime()) || Number.isNaN(target.getTime()) || dob > target) {
    return null;
  }
  let years = target.getFullYear() - dob.getFullYear();
  let months = target.getMonth() - dob.getMonth();
  let days = target.getDate() - dob.getDate();

  if (days < 0) {
    const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  const totalDays = Math.floor((target.getTime() - dob.getTime()) / (1000 * 60 * 60 * 24));
  return { years, months, days, totalDays };
}

export function calculateGst(amount: number, ratePct: number, mode: 'add' | 'remove') {
  if (amount < 0 || ratePct < 0) return { base: 0, gst: 0, total: 0 };
  if (mode === 'add') {
    const gst = (amount * ratePct) / 100;
    return { base: amount, gst, total: amount + gst };
  }
  const base = amount / (1 + ratePct / 100);
  const gst = amount - base;
  return { base, gst, total: amount };
}

export function calculateEmi(principal: number, annualRatePct: number, months: number) {
  if (principal <= 0 || months <= 0 || annualRatePct < 0) {
    return { emi: 0, totalPayment: 0, totalInterest: 0 };
  }
  if (annualRatePct === 0) {
    const emi = principal / months;
    return { emi, totalPayment: principal, totalInterest: 0 };
  }
  const r = annualRatePct / 12 / 100;
  const factor = Math.pow(1 + r, months);
  const emi = (principal * r * factor) / (factor - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export function calculateBmi(weightKg: number, heightCm: number) {
  if (weightKg <= 0 || heightCm <= 0) return null;
  const hM = heightCm / 100;
  const bmi = weightKg / (hM * hM);
  let category = 'Normal weight';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi >= 25 && bmi < 30) category = 'Overweight';
  else if (bmi >= 30) category = 'Obesity';
  return { bmi, category };
}

export function calculateProfitLoss(costPrice: number, sellingPrice: number) {
  const diff = sellingPrice - costPrice;
  const pct = costPrice > 0 ? (Math.abs(diff) / costPrice) * 100 : 0;
  return {
    type: diff >= 0 ? 'Profit' : 'Loss',
    amount: Math.abs(diff),
    percentage: pct
  };
}

export function calculateSalary(annualCtc: number, taxPct: number, pfPct: number) {
  if (annualCtc < 0) return { monthlyGross: 0, monthlyTax: 0, monthlyPf: 0, monthlyNet: 0 };
  const monthlyGross = annualCtc / 12;
  const monthlyTax = (monthlyGross * Math.max(0, taxPct)) / 100;
  const monthlyPf = (monthlyGross * Math.max(0, pfPct)) / 100;
  return {
    monthlyGross,
    monthlyTax,
    monthlyPf,
    monthlyNet: Math.max(0, monthlyGross - monthlyTax - monthlyPf)
  };
}
