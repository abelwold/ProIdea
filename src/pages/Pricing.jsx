import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageIntro from '../components/PageIntro';
import { contactFor, serviceGroups, servicePrices } from '../data/services';

export default function Pricing() {
  const { t, i18n } = useTranslation();
  const pl = i18n.resolvedLanguage === 'pl';
  const [currencyChoice, setCurrencyChoice] = useState(null);
  const currency = currencyChoice ?? (pl ? 'PLN' : 'EUR');
  const format = new Intl.NumberFormat(pl ? 'pl-PL' : 'en-IE', {
    style: 'currency', currency, maximumFractionDigits: 2, minimumFractionDigits: currency === 'PLN' ? 0 : 2,
  });

  return (
    <>
      <PageIntro label={t('studio.nav.pricing')} title={t('studio.prices.title')} description={t('studio.prices.description')}>
        <div className="currency"><span id="currency-label">{t('studio.prices.currency')}</span>
          <div role="group" aria-labelledby="currency-label">
            {['PLN', 'EUR'].map(code => <button key={code} type="button" aria-pressed={currency === code} onClick={() => setCurrencyChoice(code)}>{code}</button>)}
          </div>
        </div>
      </PageIntro>
      <div className="shell section-tight">
        {serviceGroups.map(({ key, services }) => (
          <section className="pricing-group" key={key} id={key} aria-labelledby={`heading-${key}`}>
            <h2 id={`heading-${key}`}>{t(`studio.prices.groups.${key}`)}</h2>
            <div className="card-grid">
              {services.map(service => {
                const name = t(`services.${service}.title`);
                return (
                  <article className="feature-card price-card" key={service}>
                    <h3>{name}</h3>
                    <p>{t(`services.${service}.desc`)}</p>
                    <strong className="price">{t(service === 'maintenance' ? 'studio.prices.monthly' : 'studio.prices.from', { price: format.format(servicePrices[service][currency]) })}</strong>
                    <Link className="text-link" to={contactFor(service)} aria-label={t('studio.prices.askFor', { service: name })}>{t('studio.prices.ask')}</Link>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
        <section className="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">{t('studio.prices.faqTitle')}</h2>
          {['scope', 'hosting', 'changes'].map(key => (
            <details key={key}><summary>{t(`studio.prices.faq.${key}.q`)}</summary><p>{t(`studio.prices.faq.${key}.a`)}</p></details>
          ))}
        </section>
      </div>
    </>
  );
}
