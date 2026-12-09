import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArchive, FiClock, FiLock, FiMail, FiUnlock } from 'react-icons/fi';
import PageIntro from '../components/PageIntro';
import { contactFor } from '../data/services';
import { canOpen, keepsakes, makeCapsule, openingDays, sampleToday } from '../lib/vault-demo';

export default function LegacyVaultDemo() {
  const { t, i18n } = useTranslation();
  const copy = (key, options) => t('studio.vault.' + key, options);
  const [keepsake, setKeepsake] = useState(keepsakes[0]);
  const [openingDay, setOpeningDay] = useState(openingDays[0]);
  const [capsule, setCapsule] = useState(null);
  const [previewDay, setPreviewDay] = useState(sampleToday);
  const [opened, setOpened] = useState(false);
  const heading = useRef(null);
  const ready = canOpen(capsule, previewDay);
  const date = new Intl.DateTimeFormat(i18n.resolvedLanguage === 'pl' ? 'pl-PL' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  const formatDay = value => date.format(new Date(value + 'T00:00:00Z'));

  function seal(event) {
    event.preventDefault();
    const next = makeCapsule(keepsake, openingDay);
    if (!next) return;
    setCapsule(next);
    heading.current?.focus();
  }

  function reset() {
    setKeepsake(keepsakes[0]);
    setOpeningDay(openingDays[0]);
    setCapsule(null);
    setPreviewDay(sampleToday);
    setOpened(false);
    heading.current?.focus();
  }

  return (
    <>
      <PageIntro label={t('studio.demo.badge')} title={copy('title')} description={copy('description')} />
      <div className="shell vault-layout">
        <section className="surface vault-workshop" aria-labelledby="vault-workshop">
          <div className="finance-top">
            <h2 id="vault-workshop" ref={heading} tabIndex={-1}>{copy('workshop')}</h2>
            <span className="tag">{copy('sample')}</span>
          </div>
          {!capsule ? (
            <form className="vault-form" onSubmit={seal}>
              <fieldset>
                <legend>{copy('choose')}</legend>
                <div className="vault-options">
                  {keepsakes.map(key => (
                    <label className="vault-option" key={key}>
                      <input type="radio" name="keepsake" value={key} checked={keepsake === key} onChange={() => setKeepsake(key)} />
                      <span>{copy('items.' + key + '.title')}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="field">
                <label htmlFor="vault-day">{copy('chooseDay')}</label>
                <select id="vault-day" value={openingDay} onChange={event => setOpeningDay(event.target.value)}>
                  {openingDays.map(day => <option value={day} key={day}>{formatDay(day)}</option>)}
                </select>
              </div>
              <button className="button button-primary vault-button" type="submit"><FiLock aria-hidden="true" /> {copy('seal')}</button>
            </form>
          ) : (
            <div className="vault-slot">
              <dl className="vault-dates">
                <div><dt>{copy('currentDay')}</dt><dd><time dateTime={previewDay}>{formatDay(previewDay)}</time></dd></div>
                <div><dt>{copy('openOn')}</dt><dd><time dateTime={capsule.openingDay}>{formatDay(capsule.openingDay)}</time></dd></div>
              </dl>
              <div className="vault-envelope">
                {opened ? <FiMail aria-hidden="true" /> : ready ? <FiUnlock aria-hidden="true" /> : <FiLock aria-hidden="true" />}
                <div role="status">
                  <h3>{opened ? copy('items.' + capsule.keepsake + '.title') : copy(ready ? 'ready' : 'locked')}</h3>
                  <p>{opened ? copy('items.' + capsule.keepsake + '.text') : copy(ready ? 'readyBody' : 'lockedBody')}</p>
                </div>
              </div>
              <div className="button-row">
                {!ready && <button className="button button-primary vault-button" type="button" onClick={() => { setPreviewDay(capsule.openingDay); heading.current?.focus(); }}><FiClock aria-hidden="true" /> {copy('advance')}</button>}
                {ready && !opened && <button className="button button-primary vault-button" type="button" onClick={() => { setOpened(true); heading.current?.focus(); }}><FiUnlock aria-hidden="true" /> {copy('open')}</button>}
                <button className="button button-outline" type="button" onClick={reset}>{copy('reset')}</button>
              </div>
            </div>
          )}
          <p className="aside-note">{copy('boundary')}</p>
        </section>
        <aside className="surface vault-aside">
          <FiArchive className="vault-aside-icon" aria-hidden="true" />
          <h2>{copy('scenario')}</h2>
          <ol className="instructions">
            <li>{copy('step1')}</li>
            <li>{copy('step2')}</li>
            <li>{copy('step3')}</li>
          </ol>
          <Link className="button button-primary" to={contactFor('customFeature')}>{copy('inquire')}</Link>
        </aside>
      </div>
    </>
  );
}
