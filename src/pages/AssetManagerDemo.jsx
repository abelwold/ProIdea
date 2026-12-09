import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiEdit2, FiPieChart } from 'react-icons/fi';
import PageIntro from '../components/PageIntro';
import { contactFor } from '../data/services';
import { assetOwners, getAssetView, parseAssetValue, sampleAssets, updateAssetValue } from '../lib/asset-demo';

export default function AssetManagerDemo() {
  const { t, i18n } = useTranslation();
  const copy = key => t('studio.assets.' + key);
  const [assets, setAssets] = useState(sampleAssets);
  const [owner, setOwner] = useState('all');
  const [editor, setEditor] = useState(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const inputRef = useRef(null);
  const focusRow = useRef(null);
  const { rows, groups, total } = getAssetView(assets, owner);
  const money = new Intl.NumberFormat(i18n.resolvedLanguage === 'pl' ? 'pl-PL' : 'en-GB', {
    style: 'currency', currency: 'PLN', currencyDisplay: 'code', maximumFractionDigits: 0,
  });

  useEffect(() => {
    if (editor !== null) inputRef.current?.focus();
  }, [editor]);

  function selectOwner(next) {
    setOwner(next);
    setEditor(null);
    setError(false);
  }

  function edit(asset, trigger) {
    if (editor === asset.id) return closeEditor();
    focusRow.current = trigger;
    setEditor(asset.id);
    setInput(String(asset.value));
    setError(false);
  }

  function closeEditor() {
    setEditor(null);
    setError(false);
    focusRow.current?.focus();
  }

  function save(event) {
    event.preventDefault();
    const amount = parseAssetValue(input);
    if (amount === null) {
      setError(true);
      inputRef.current?.focus();
      return;
    }
    setAssets(current => updateAssetValue(current, editor, amount));
    closeEditor();
  }

  function reset() {
    setAssets(sampleAssets);
    selectOwner('all');
  }

  return (
    <>
      <PageIntro label={t('studio.demo.badge')} title={copy('title')} description={copy('description')} />
      <div className="shell asset-layout">
        <section className="surface asset-inventory" aria-labelledby="asset-inventory">
          <div className="finance-top">
            <h2 id="asset-inventory">{copy('inventory')}</h2>
            <span className="tag">{copy('sample')}</span>
          </div>
          <div className="field asset-filter">
            <label htmlFor="asset-owner">{copy('filter')}</label>
            <select id="asset-owner" value={owner} onChange={event => selectOwner(event.target.value)}>
              {['all', ...assetOwners].map(key => <option value={key} key={key}>{copy('owners.' + key)}</option>)}
            </select>
          </div>
          <ul className="asset-list">
            {rows.map(asset => (
              <li key={asset.id} className="asset-row">
                <div className="asset-row-head">
                  <div><h3>{copy('items.' + asset.id)}</h3><p>{copy('categories.' + asset.category)} · {copy('owners.' + asset.owner)}</p></div>
                  <strong>{money.format(asset.value)}</strong>
                  <button type="button" className="button button-outline asset-edit" aria-expanded={editor === asset.id}
                    aria-label={t('studio.assets.editLabel', { name: copy('items.' + asset.id) })} onClick={event => edit(asset, event.currentTarget)}>
                    <FiEdit2 aria-hidden="true" /> {copy('edit')}
                  </button>
                </div>
                {editor === asset.id && (
                  <form className="asset-editor" onSubmit={save} noValidate>
                    <div className="field">
                      <label htmlFor="asset-value">{copy('newValue')}</label>
                      <input id="asset-value" type="text" inputMode="numeric" value={input} ref={inputRef}
                        aria-invalid={error} aria-describedby={error ? 'asset-error' : undefined}
                        onChange={event => { setInput(event.target.value); setError(false); }} />
                    </div>
                    {error && <p className="form-error" id="asset-error" role="alert">{copy('invalid')}</p>}
                    <div className="button-row">
                      <button type="submit" className="button button-primary">{copy('save')}</button>
                      <button type="button" className="button button-outline" onClick={closeEditor}>{copy('cancel')}</button>
                    </div>
                  </form>
                )}
              </li>
            ))}
          </ul>
          <button type="button" className="button button-outline" onClick={reset}>{copy('reset')}</button>
          <p className="aside-note">{copy('boundary')}</p>
        </section>
        <aside className="surface asset-overview" aria-labelledby="asset-overview">
          <div className="asset-overview-title"><FiPieChart aria-hidden="true" /><h2 id="asset-overview">{copy('overview')}</h2></div>
          <div className="asset-total" role="status">
            <span>{copy('total')}</span>
            <strong>{money.format(total)}</strong>
            <small>{t('studio.assets.count', { count: rows.length })} · {copy('owners.' + owner)}</small>
          </div>
          <h3>{copy('breakdown')}</h3>
          <ul className="finance-bars">
            {groups.map(({ key, value }, i) => (
              <li key={key}>
                <div><span>{copy('categories.' + key)}</span><strong>{money.format(value)}</strong></div>
                <span className="bar-track" aria-hidden="true"><span className={'bar-fill bar-color-' + i} style={{ width: (total ? value / total * 100 : 0) + '%' }} /></span>
              </li>
            ))}
          </ul>
          <Link className="button button-primary" to={contactFor('adminDashboard')}>{copy('inquire')}</Link>
        </aside>
      </div>
    </>
  );
}
