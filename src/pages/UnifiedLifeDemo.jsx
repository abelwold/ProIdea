import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiBookmark, FiSearch } from 'react-icons/fi';
import PageIntro from '../components/PageIntro';
import { contactFor } from '../data/services';
import { demoItems, findHubItems, hubSections } from '../lib/hub-demo';

export default function UnifiedLifeDemo() {
  const { t, i18n } = useTranslation();
  const [section, setSection] = useState('trips');
  const [search, setSearch] = useState('');
  const [pinned, setPinned] = useState([]);
  const [onlyPinned, setOnlyPinned] = useState(false);
  const inputRef = useRef(null);
  const filterRef = useRef(null);
  const items = demoItems.map(item => ({
    ...item, title: t(`studio.hub.items.${item.id}.title`), text: t(`studio.hub.items.${item.id}.text`),
  }));
  const shown = findHubItems(items, { section, search, pinned, onlyPinned });
  const date = new Intl.DateTimeFormat(i18n.resolvedLanguage === 'pl' ? 'pl-PL' : 'en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

  function selectSection(next) {
    setSection(next);
    setSearch('');
  }

  function togglePin(id, wasPinned) {
    if (wasPinned && onlyPinned) filterRef.current?.focus();
    setPinned(value => value.includes(id) ? value.filter(item => item !== id) : [...value, id]);
  }

  function clearFilters() {
    setSearch('');
    setOnlyPinned(false);
    inputRef.current?.focus();
  }

  return (
    <>
      <PageIntro label={t('studio.demo.badge')} title={t('studio.hub.title')} description={t('studio.hub.description')} />
      <div className="shell hub-layout">
        <section className="surface hub-browser" aria-labelledby="archive-title">
          <div className="finance-top">
            <h2 id="archive-title">{t('studio.hub.archiveTitle')}</h2>
            <span className="tag">{t('studio.hub.sample')}</span>
          </div>
          <div className="hub-sections" role="group" aria-label={t('studio.hub.groups')}>
            {hubSections.map(key => (
              <button type="button" className="button button-outline" key={key} aria-pressed={section === key} onClick={() => selectSection(key)}>
                {t(`studio.hub.sections.${key}`)}
              </button>
            ))}
          </div>
          <div className="hub-toolbar">
            <div className="field">
              <label htmlFor="hub-search">{t('studio.hub.search')}</label>
              <div className="hub-search">
                <FiSearch aria-hidden="true" />
                <input id="hub-search" type="search" value={search} ref={inputRef} autoComplete="off" maxLength="80" onChange={event => setSearch(event.target.value)} />
              </div>
            </div>
            <label className="hub-filter"><input type="checkbox" ref={filterRef} checked={onlyPinned} onChange={event => setOnlyPinned(event.target.checked)} /> {t('studio.hub.pinnedOnly')}</label>
          </div>
          <p className="hub-result" role="status">{t('studio.hub.results', { count: shown.length })}</p>
          {shown.length ? (
            <ul className="hub-records">
              {shown.map(item => {
                const marked = pinned.includes(item.id);
                return (
                  <li key={item.id}>
                    <details>
                      <summary>{item.title}</summary>
                      <p>{item.text}</p>
                    </details>
                    <div className="hub-record-meta">
                      <div><time dateTime={item.date}>{date.format(new Date(item.date + 'T00:00:00Z'))}</time><span className="tag">{t(`studio.hub.tags.${item.tag}`)}</span></div>
                      <button type="button" className="button button-outline hub-pin" aria-pressed={marked} aria-label={t('studio.hub.pinLabel', { title: item.title })} onClick={() => togglePin(item.id, marked)}>
                        <FiBookmark aria-hidden="true" /> {t(marked ? 'studio.hub.pinned' : 'studio.hub.pin')}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="hub-empty">
              <p>{t('studio.hub.empty')}</p>
              <button type="button" className="button button-outline" onClick={clearFilters}>{t('studio.hub.clear')}</button>
            </div>
          )}
          <p className="aside-note">{t('studio.hub.boundary')}</p>
        </section>
        <aside className="surface hub-aside">
          <h2>{t('studio.hub.scenarioTitle')}</h2>
          <ol className="instructions">
            <li>{t('studio.hub.step1')}</li>
            <li>{t('studio.hub.step2')}</li>
            <li>{t('studio.hub.step3')}</li>
          </ol>
          <Link className="button button-primary" to={contactFor('adminDashboard')}>{t('studio.hub.inquire')}</Link>
        </aside>
      </div>
    </>
  );
}
