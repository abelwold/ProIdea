import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageIntro from '../components/PageIntro';
import FinanceSummary from '../components/FinanceSummary';
import { addExpense, categories, initialDemo, parseAmount } from '../lib/finance-demo';
import { useDemoMoney } from '../lib/useDemoMoney';
import { contactFor } from '../data/services';

export default function FinanceDemo() {
  const { t } = useTranslation();
  const money = useDemoMoney();
  const [demo, setDemo] = useState(initialDemo);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(null);
  const formRef = useRef(null);
  const titleOf = entry => entry.custom ? entry.title : t(`studio.finance.examples.${entry.title}`);

  function add(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const title = String(values.get('title') ?? '').trim();
    const category = String(values.get('category') ?? '');
    const cents = parseAmount(values.get('amount') ?? '');
    if (!title || title.length > 65 || cents === null || !categories.includes(category)) {
      setError(!title || title.length > 65 ? 'badTitle' : 'badAmount');
      setStatus(null);
      form.elements.namedItem(!title || title.length > 65 ? 'title' : 'amount')?.focus();
      return;
    }
    setDemo(state => addExpense(state, { title, category, cents }));
    setError(null);
    setStatus({ key: 'added', title });
    form.reset();
    form.elements.namedItem('title')?.focus();
  }

  function remove(entry, event) {
    const next = event.currentTarget.closest('li')?.nextElementSibling?.querySelector('button');
    const previous = event.currentTarget.closest('li')?.previousElementSibling?.querySelector('button');
    (next || previous || formRef.current?.elements.namedItem('title'))?.focus();
    setDemo(state => ({ ...state, entries: state.entries.filter(item => item.id !== entry.id) }));
    setStatus({ key: 'removed', title: titleOf(entry) });
  }

  function reset() {
    setDemo(initialDemo);
    formRef.current?.reset();
    setError(null);
    setStatus({ key: 'resetDone' });
  }

  return (
    <>
      <PageIntro label={t('studio.demo.badge')} title={t('studio.finance.title')} description={t('studio.finance.description')} />
      <div className="shell finance-layout">
        <FinanceSummary entries={demo.entries} />
        <form className="surface finance-form" aria-labelledby="add-expense-title" onSubmit={add} ref={formRef}>
          <h2 id="add-expense-title">{t('studio.finance.addTitle')}</h2>
          <div className="field">
            <label htmlFor="expense-title">{t('studio.finance.entry')}</label>
            <input id="expense-title" name="title" placeholder={t('studio.finance.example')} autoComplete="off" maxLength="65" required />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="expense-amount">{t('studio.finance.amount')}</label>
              <input id="expense-amount" name="amount" inputMode="decimal" autoComplete="off" aria-invalid={error === 'badAmount' || undefined} aria-describedby="expense-hint" maxLength="8" required />
              <small id="expense-hint">{t('studio.finance.amountHint')}</small>
            </div>
            <div className="field">
              <label htmlFor="expense-category">{t('studio.finance.category')}</label>
              <select id="expense-category" name="category" defaultValue="food">
                {categories.map(key => <option value={key} key={key}>{t(`studio.finance.categories.${key}`)}</option>)}
              </select>
            </div>
          </div>
          {error && <p className="form-error" role="alert">{t(`studio.finance.${error}`)}</p>}
          <div className="button-row">
            <button type="submit" className="button button-primary">{t('studio.finance.add')}</button>
            <button type="button" className="button button-outline" onClick={reset}>{t('studio.finance.reset')}</button>
          </div>
          <p className="form-status" role="status">{status ? t(`studio.finance.${status.key}`, { title: status.title }) : ''}</p>
          <p className="aside-note">{t('studio.finance.boundary')}</p>
        </form>
        <section className="surface finance-ledger" aria-labelledby="expenses-title">
          <h2 id="expenses-title">{t('studio.finance.expenses')}</h2>
          {demo.entries.length ? (
            <ul>{[...demo.entries].reverse().map(entry => (
              <li key={entry.id}>
                <span><strong>{titleOf(entry)}</strong><small>{t(`studio.finance.categories.${entry.category}`)}</small></span>
                <span className="finance-ledger-actions">
                  <strong>{money(entry.cents)}</strong>
                  <button type="button" className="button button-outline" aria-label={t('studio.finance.removeEntry', { title: titleOf(entry) })} onClick={event => remove(entry, event)}>{t('studio.finance.remove')}</button>
                </span>
              </li>
            ))}</ul>
          ) : <p className="body-copy">{t('studio.finance.empty')}</p>}
        </section>
        <section className="surface finance-next">
          <h2>{t('studio.finance.customTitle')}</h2>
          <p className="body-copy">{t('studio.finance.customCopy')}</p>
          <Link className="button button-primary" to={contactFor('adminDashboard')}>{t('studio.finance.inquire')}</Link>
        </section>
      </div>
    </>
  );
}
