import { useTranslation } from 'react-i18next';
import { budget, categories, exampleExpenses, expenseTotals } from '../lib/finance-demo';

import { useDemoMoney } from '../lib/useDemoMoney';

export default function FinanceSummary({ entries = exampleExpenses }) {
  const { t } = useTranslation();
  const money = useDemoMoney();
  const { byCategory, total, remaining } = expenseTotals(entries);
  return (
    <section className="surface finance-summary" aria-label={t('studio.finance.overview')}>
      <div className="finance-top">
        <h2>{t('studio.finance.overview')}</h2>
        <span className="tag">{t('studio.finance.sample')}</span>
      </div>
      <dl className="finance-metrics" aria-live="polite">
        <div><dt>{t('studio.finance.budget')}</dt><dd>{money(budget)}</dd></div>
        <div><dt>{t('studio.finance.spent')}</dt><dd>{money(total)}</dd></div>
        <div className={remaining < 0 ? 'finance-over' : ''}>
          <dt>{t(remaining < 0 ? 'studio.finance.over' : 'studio.finance.left')}</dt>
          <dd>{money(Math.abs(remaining))}</dd>
        </div>
      </dl>
      <h3>{t('studio.finance.chart')}</h3>
      <ul className="finance-bars">
        {categories.map((category, idx) => {
          const value = byCategory[category];
          const share = total ? (value / total) * 100 : 0;
          return (
            <li key={category}>
              <div><span>{t(`studio.finance.categories.${category}`)}</span><strong>{money(value)}</strong></div>
              <span className="bar-track" aria-hidden="true"><span className={`bar-fill bar-color-${idx}`} style={{ width: `${share}%` }} /></span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
