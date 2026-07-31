import React, { useState, useMemo } from 'react';
import { Calculator, DollarSign, Percent, Calendar, PieChart as PieIcon, ShieldAlert, ArrowRight, Info } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

interface MortgageCalculatorWidgetProps {
  initialPrice?: number;
  initialHoa?: number;
}

export const MortgageCalculatorWidget: React.FC<MortgageCalculatorWidgetProps> = ({
  initialPrice = 1850000,
  initialHoa = 250,
}) => {
  const [homePrice, setHomePrice] = useState<number>(initialPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [propertyTaxRate, setPropertyTaxRate] = useState<number>(1.2);
  const [homeInsuranceAnnual, setHomeInsuranceAnnual] = useState<number>(1800);
  const [hoaMonthly, setHoaMonthly] = useState<number>(initialHoa);

  // Derived Values
  const downPaymentAmount = useMemo(() => {
    return Math.round((homePrice * downPaymentPercent) / 100);
  }, [homePrice, downPaymentPercent]);

  const loanAmount = useMemo(() => {
    return Math.max(0, homePrice - downPaymentAmount);
  }, [homePrice, downPaymentAmount]);

  const monthlyBreakdown = useMemo(() => {
    const monthlyInterestRate = interestRate / 100 / 12;
    const totalPaymentsCount = loanTermYears * 12;

    let monthlyPrincipalInterest = 0;
    if (monthlyInterestRate > 0 && loanAmount > 0) {
      monthlyPrincipalInterest =
        (loanAmount *
          (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalPaymentsCount))) /
        (Math.pow(1 + monthlyInterestRate, totalPaymentsCount) - 1);
    } else if (loanAmount > 0) {
      monthlyPrincipalInterest = loanAmount / totalPaymentsCount;
    }

    const monthlyTax = (homePrice * (propertyTaxRate / 100)) / 12;
    const monthlyInsurance = homeInsuranceAnnual / 12;
    const totalMonthly = monthlyPrincipalInterest + monthlyTax + monthlyInsurance + hoaMonthly;

    const totalPaidOverTerm = monthlyPrincipalInterest * totalPaymentsCount;
    const totalInterestPaid = Math.max(0, totalPaidOverTerm - loanAmount);

    return {
      principalAndInterest: Math.round(monthlyPrincipalInterest),
      propertyTax: Math.round(monthlyTax),
      insurance: Math.round(monthlyInsurance),
      hoa: Math.round(hoaMonthly),
      totalMonthly: Math.round(totalMonthly),
      totalInterestPaid: Math.round(totalInterestPaid),
      totalPaymentsOverTerm: Math.round(totalPaidOverTerm + (monthlyTax + monthlyInsurance + hoaMonthly) * totalPaymentsCount),
    };
  }, [homePrice, loanAmount, interestRate, loanTermYears, propertyTaxRate, homeInsuranceAnnual, hoaMonthly]);

  const chartData = [
    { name: 'Principal & Interest', value: monthlyBreakdown.principalAndInterest, color: '#4f46e5' },
    { name: 'Property Taxes', value: monthlyBreakdown.propertyTax, color: '#38bdf8' },
    { name: 'Home Insurance', value: monthlyBreakdown.insurance, color: '#10b981' },
    { name: 'HOA Fees', value: monthlyBreakdown.hoa, color: '#ec4899' },
  ].filter(item => item.value > 0);

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 text-white shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-indigo-600/10 border border-indigo-500/30 text-indigo-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold tracking-tight">Interactive Mortgage Calculator</h3>
            <p className="text-xs text-slate-400">Estimate your total monthly ownership commitment</p>
          </div>
        </div>

        <div className="text-right">
          <span className="block text-xs uppercase font-semibold text-slate-400 tracking-wider">Estimated Monthly</span>
          <span className="text-3xl font-black text-indigo-400 tracking-tight">
            ${monthlyBreakdown.totalMonthly.toLocaleString()}
            <span className="text-xs text-slate-400 font-medium">/mo</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Controls Column (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Home Price Input */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
              <span>Home Purchase Price</span>
              <span className="text-white font-extrabold">${homePrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={200000}
              max={10000000}
              step={50000}
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full accent-indigo-600 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Down Payment (% and $) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Down Payment (%)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min={0}
                  max={90}
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Math.min(90, Math.max(0, Number(e.target.value))))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
                <Percent className="w-4 h-4 text-slate-500 absolute right-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Down Payment ($)
              </label>
              <div className="relative">
                <input
                  type="text"
                  disabled
                  value={`$${downPaymentAmount.toLocaleString()}`}
                  className="w-full bg-slate-800/60 border border-slate-800 rounded-xl px-3 py-2 text-sm font-bold text-amber-400 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Interest Rate & Loan Term */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Interest Rate (%)
              </label>
              <input
                type="number"
                step="0.1"
                min={1}
                max={15}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">
                Loan Term (Years)
              </label>
              <select
                value={loanTermYears}
                onChange={(e) => setLoanTermYears(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              >
                <option value={15}>15-Year Fixed</option>
                <option value={20}>20-Year Fixed</option>
                <option value={30}>30-Year Fixed</option>
              </select>
            </div>
          </div>

          {/* Taxes, Insurance, HOA */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">Prop Tax (%/yr)</label>
              <input
                type="number"
                step="0.1"
                value={propertyTaxRate}
                onChange={(e) => setPropertyTaxRate(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">Insurance ($/yr)</label>
              <input
                type="number"
                step="100"
                value={homeInsuranceAnnual}
                onChange={(e) => setHomeInsuranceAnnual(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1">HOA ($/mo)</label>
              <input
                type="number"
                step="25"
                value={hoaMonthly}
                onChange={(e) => setHoaMonthly(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white"
              />
            </div>
          </div>
        </div>

        {/* Visual Chart Breakdown (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-slate-950/60 p-5 rounded-xl border border-slate-800">
          <div className="w-full h-44 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`$${value.toLocaleString()}/mo`, 'Monthly']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-[10px] font-bold uppercase text-slate-400">Total</span>
              <span className="text-base font-extrabold text-white">${monthlyBreakdown.totalMonthly}</span>
            </div>
          </div>

          {/* Legend Items */}
          <div className="w-full space-y-2 mt-4 text-xs">
            {chartData.map((item) => (
              <div key={item.name} className="flex items-center justify-between font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-300">{item.name}</span>
                </div>
                <span className="text-white">${item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Amortization & Loan Lifetime Summary Bar */}
      <div className="mt-6 pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs">
        <div className="p-2.5 rounded-xl bg-slate-950/40">
          <span className="block text-[11px] text-slate-400 font-semibold">Total Loan Amount</span>
          <span className="text-sm font-extrabold text-amber-400">${loanAmount.toLocaleString()}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950/40">
          <span className="block text-[11px] text-slate-400 font-semibold">Total Down Payment</span>
          <span className="text-sm font-extrabold text-emerald-400">${downPaymentAmount.toLocaleString()}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950/40">
          <span className="block text-[11px] text-slate-400 font-semibold">Total Interest Paid ({loanTermYears}y)</span>
          <span className="text-sm font-extrabold text-indigo-400">${monthlyBreakdown.totalInterestPaid.toLocaleString()}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950/40">
          <span className="block text-[11px] text-slate-400 font-semibold">Total Cost of Borrowing</span>
          <span className="text-sm font-extrabold text-rose-400">${monthlyBreakdown.totalPaymentsOverTerm.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
