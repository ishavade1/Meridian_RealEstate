import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { formatPrice } from '../../utils/format';

export default function MortgageCalculator({ price }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);

  const { monthly, loanAmount, totalInterest } = useMemo(() => {
    const downPayment = (price * downPaymentPct) / 100;
    const principal = price - downPayment;
    const monthlyRate = rate / 100 / 12;
    const numPayments = years * 12;

    if (monthlyRate === 0) {
      const m = principal / numPayments;
      return { monthly: m, loanAmount: principal, totalInterest: 0 };
    }

    const m =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);

    return {
      monthly: m,
      loanAmount: principal,
      totalInterest: m * numPayments - principal,
    };
  }, [price, downPaymentPct, rate, years]);

  return (
    <div className="rounded-2xl bg-card dark:bg-dark-card shadow-soft p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center">
          <Calculator size={20} className="text-gold" />
        </span>
        <h2 className="font-heading text-xl font-semibold text-primary dark:text-white">Mortgage Calculator</h2>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <label htmlFor="down-payment" className="text-secondary dark:text-slate-400">Down Payment</label>
            <span className="font-semibold text-primary dark:text-white">
              {downPaymentPct}% ({formatPrice((price * downPaymentPct) / 100)})
            </span>
          </div>
          <input
            id="down-payment"
            type="range"
            min={0}
            max={80}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <label htmlFor="interest-rate" className="text-secondary dark:text-slate-400">Interest Rate</label>
            <span className="font-semibold text-primary dark:text-white">{rate}%</span>
          </div>
          <input
            id="interest-rate"
            type="range"
            min={2}
            max={12}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <label htmlFor="loan-term" className="text-secondary dark:text-slate-400">Loan Term</label>
            <span className="font-semibold text-primary dark:text-white">{years} years</span>
          </div>
          <input
            id="loan-term"
            type="range"
            min={5}
            max={30}
            step={5}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-primary/10 dark:border-white/10 text-center">
        <p className="text-xs text-secondary dark:text-slate-400 uppercase tracking-wide">Estimated Monthly Payment</p>
        <p className="font-heading text-4xl font-bold text-gold mt-2">{formatPrice(Math.round(monthly))}</p>
        <div className="grid grid-cols-2 gap-4 mt-6 text-left">
          <div>
            <p className="text-xs text-secondary dark:text-slate-400">Loan Amount</p>
            <p className="font-semibold text-primary dark:text-white">{formatPrice(Math.round(loanAmount))}</p>
          </div>
          <div>
            <p className="text-xs text-secondary dark:text-slate-400">Total Interest</p>
            <p className="font-semibold text-primary dark:text-white">{formatPrice(Math.round(totalInterest))}</p>
          </div>
        </div>
      </div>
      <p className="text-[11px] text-secondary/70 dark:text-slate-500 mt-5 leading-relaxed">
        This estimate excludes property tax, insurance, and HOA dues. Contact an agent for a precise quote.
      </p>
    </div>
  );
}
