import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiAward, FiBriefcase } from 'react-icons/fi';
import PageIntro from '../components/PageIntro';
import DemoAside from '../components/DemoAside';
import { milestoneTimeline } from '../lib/project-demos';

export default function MilestoneDemo() {
  const { t, i18n } = useTranslation();
  const copy = key => t('studio.milestone.' + key);
  const [phase, setPhase] = useState('all');
  const [order, setOrder] = useState('newest');
  const entries = milestoneTimeline(phase, order);
  const format = new Intl.DateTimeFormat(i18n.resolvedLanguage === 'pl' ? 'pl-PL' : 'en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

  return (
    <>
      <PageIntro label={t('studio.demo.badge')} title={copy('title')} description={copy('description')} />
      <div className="shell demo-workspace">
        <section className="surface" aria-labelledby="milestone-heading">
          <div className="finance-top">
            <h2 id="milestone-heading">{copy('timeline')}</h2>
            <span className="tag">{t('studio.work.fictional')}</span>
          </div>
          <div className="demo-controls">
            <div className="field">
              <label htmlFor="milestone-phase">{copy('phase')}</label>
              <select id="milestone-phase" value={phase} onChange={event => setPhase(event.target.value)}>
                {['all', 'learning', 'career'].map(key => <option key={key} value={key}>{copy('phases.' + key)}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="milestone-order">{copy('sort')}</label>
              <select id="milestone-order" value={order} onChange={event => setOrder(event.target.value)}>
                {['newest', 'oldest'].map(key => <option key={key} value={key}>{copy('orders.' + key)}</option>)}
              </select>
            </div>
          </div>
          <p className="demo-count" role="status">{t('studio.milestone.count', { count: entries.length })}</p>
          <ol className="milestone-timeline">
            {entries.map(entry => (
              <li key={entry.id}>
                <span className="timeline-icon">{entry.phase === 'learning' ? <FiAward aria-hidden="true" /> : <FiBriefcase aria-hidden="true" />}</span>
                <div>
                  <div className="timeline-meta"><time dateTime={entry.date}>{format.format(new Date(entry.date + 'T00:00:00Z'))}</time><span className="tag">{copy('phases.' + entry.phase)}</span></div>
                  <h3>{copy('items.' + entry.id + '.title')}</h3>
                  <details><summary>{copy('details')}</summary><p>{copy('items.' + entry.id + '.text')}</p></details>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <DemoAside project="milestone" />
      </div>
    </>
  );
}
