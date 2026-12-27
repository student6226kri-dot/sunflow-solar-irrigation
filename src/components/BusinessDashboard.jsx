import { useState } from 'react';
import { KIT_BUDGET_ITEMS, SALES_TARGETS } from '../data/sunflowData';

const SELLING_PRICE = 33000;
const DIRECT_COST = 28000;
const GROSS_MARGIN = SELLING_PRICE - DIRECT_COST;

function formatINR(value) {
  return `₹${value.toLocaleString('en-IN')}`;
}

export default function BusinessDashboard() {
  const [kitsPerMonth, setKitsPerMonth] = useState(4);
  const [fixedExpenses, setFixedExpenses] = useState(10000);

  const totalRevenue = kitsPerMonth * SELLING_PRICE;
  const totalGrossMargin = kitsPerMonth * GROSS_MARGIN;
  const netBeforeTax = totalGrossMargin - fixedExpenses;
  const breakEvenKits = Math.ceil(fixedExpenses / GROSS_MARGIN);
  const maxKits = Math.max(...SALES_TARGETS.map((item) => item.kits));

  return (
    <div className="finance-grid">
      <div className="finance-card">
        <h3>Illustrative Kit Cost &amp; Margin</h3>
        <p className="finance-sub">
          Classroom educational estimates per demonstration kit (not supplier quotations).
        </p>

        <table className="cost-table">
          <thead>
            <tr>
              <th>Component / Activity</th>
              <th>Estimate</th>
            </tr>
          </thead>
          <tbody>
            {KIT_BUDGET_ITEMS.map((row) => (
              <tr key={row.item}>
                <td>{row.item}</td>
                <td>{formatINR(row.amount)}</td>
              </tr>
            ))}
            <tr className="total-row">
              <td>Estimated Direct Cost</td>
              <td>{formatINR(DIRECT_COST)}</td>
            </tr>
          </tbody>
        </table>

        <div className="margin-pills">
          <div className="margin-pill">
            <span>Selling Price</span>
            <strong style={{ color: 'var(--text)' }}>{formatINR(SELLING_PRICE)}</strong>
          </div>
          <div className="margin-pill">
            <span>Direct Cost</span>
            <strong style={{ color: 'var(--text-secondary)' }}>{formatINR(DIRECT_COST)}</strong>
          </div>
          <div className="margin-pill">
            <span>Gross Margin</span>
            <strong style={{ color: 'var(--emerald)' }}>{formatINR(GROSS_MARGIN)}</strong>
          </div>
        </div>

        <p style={{ margin: '14px 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Note: Gross margin is before overheads, taxes, warranty claims, and replacement parts.
        </p>
      </div>

      <div className="finance-card">
        <h3>6-Month Target &amp; Break-Even Simulator</h3>
        <p className="finance-sub">
          Planning target of 13 kits ({formatINR(429000)} revenue) across Months 1–6.
        </p>

        <div className="chart-bars" aria-label="6-month sales target bar chart">
          {SALES_TARGETS.map((bar) => {
            const heightPct = Math.round((bar.kits / maxKits) * 100);
            return (
              <div
                key={bar.month}
                className="bar-col"
                title={`${bar.month}: ${bar.kits} kit(s) — ${formatINR(bar.revenue)}`}
              >
                <span className="bar-val">{bar.kits}</span>
                <div className="bar-fill" style={{ height: `${Math.max(heightPct, 18)}%` }} />
                <span className="bar-label">{bar.month}</span>
              </div>
            );
          })}
        </div>

        <div className="sim-sliders">
          <div className="slider-row">
            <label htmlFor="kits-slider">
              <span>Simulated Monthly Sales</span>
              <strong>{kitsPerMonth} kit{kitsPerMonth === 1 ? '' : 's'}</strong>
            </label>
            <input
              id="kits-slider"
              type="range"
              min="1"
              max="10"
              value={kitsPerMonth}
              onChange={(e) => setKitsPerMonth(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <label htmlFor="fixed-slider">
              <span>Monthly Fixed Expenses</span>
              <strong>{formatINR(fixedExpenses)}</strong>
            </label>
            <input
              id="fixed-slider"
              type="range"
              min="5000"
              max="25000"
              step="2500"
              value={fixedExpenses}
              onChange={(e) => setFixedExpenses(Number(e.target.value))}
            />
          </div>

          <div className="breakeven-result">
            <span>
              Revenue: <strong>{formatINR(totalRevenue)}</strong>
            </span>
            <span>
              Break-even: <strong>{breakEvenKits} kits/mo</strong>
            </span>
            <span style={{ color: netBeforeTax >= 0 ? 'var(--emerald)' : 'var(--rose)' }}>
              {netBeforeTax >= 0 ? 'Surplus' : 'Shortfall'}:{' '}
              <strong>{formatINR(Math.abs(netBeforeTax))}</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
