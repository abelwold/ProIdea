import { Link } from 'react-router-dom';
import { FiCoffee, FiGrid, FiMonitor } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import LoyaltyCard from '../components/LoyaltyCard';

const features = [
  { key: 'websites', Icon: FiMonitor, href: '/pricing#websites' },
  { key: 'dashboards', Icon: FiGrid, href: '/pricing#tools' },
  { key: 'loyalty', Icon: FiCoffee, href: '/projects/loyalty-card' },
];

export default function Home() {
  const { t } = useTranslation();
  return (
    <>
      <section className="home-hero">
        <div className="shell hero-layout">
          <div>
            <p className="eyebrow">{t('studio.home.eyebrow')}</p>
            <h1>{t('studio.home.title')}</h1>
            <p className="lede">{t('studio.home.description')}</p>
            <div className="button-row">
              <Link className="button button-primary" to="/contact">{t('studio.nav.contact')}</Link>
              <Link className="button button-outline" to="/projects">{t('studio.nav.projects')}</Link>
            </div>
          </div>
          <div className="hero-demo">
            <p className="demo-label">{t('studio.home.featured')}</p>
            <LoyaltyCard />
            <Link className="text-link" to="/projects/loyalty-card">{t('studio.demo.try')}</Link>
          </div>
        </div>
      </section>
      <section className="shell section" aria-labelledby="services-title">
        <p className="eyebrow">{t('studio.home.offerLabel')}</p>
        <h2 id="services-title">{t('home.servicesTitle')}</h2>
        <div className="card-grid">
          {features.map(feature => (
            <article key={feature.key} className="feature-card">
              <span className="feature-icon"><feature.Icon aria-hidden="true" /></span>
              <h3>{t(`home.services.${feature.key}.title`)}</h3>
              <p>{t(`home.services.${feature.key}.description`)}</p>
              <Link className="text-link" to={feature.href}>{t(`studio.home.learn.${feature.key}`)}</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="process-band">
        <div className="shell section">
          <p className="eyebrow">{t('studio.home.processLabel')}</p>
          <h2>{t('home.processTitle')}</h2>
          <ol className="card-grid steps">
            {['scope', 'build', 'launch'].map((step, index) => (
              <li key={step}><span aria-hidden="true">0{index + 1}</span><p>{t(`home.process.${step}`)}</p></li>
            ))}
          </ol>
          <Link className="button button-primary" to="/contact">{t('studio.nav.contact')}</Link>
        </div>
      </section>
    </>
  );
}
