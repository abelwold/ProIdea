import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageIntro from '../components/PageIntro';
import LoyaltyCard from '../components/LoyaltyCard';
import FinanceSummary from '../components/FinanceSummary';
import VaultSummary from '../components/VaultSummary';
import AssetSummary from '../components/AssetSummary';
import HubSummary from '../components/HubSummary';

const concepts = [
  ['milestoneTracker', 'Milestone_Tracker.png'],
  ['familyTree', 'Family_Tree_Viewer.png'],
  ['cloudDashboard', 'Private_Cloud_Dashboard.png'],
];

export default function Projects() {
  const { t } = useTranslation();
  return (
    <>
      <PageIntro label={t('studio.nav.projects')} title={t('studio.work.title')} description={t('studio.work.description')} />
      <section className="shell split featured-work" aria-labelledby="featured-title">
        <div>
          <p className="eyebrow">{t('studio.demo.badge')}</p>
          <h2 id="featured-title">{t('studio.demo.title')}</h2>
          <p className="body-copy">{t('studio.work.featured')}</p>
          <Link className="button button-primary" to="/projects/loyalty-card">{t('studio.demo.try')}</Link>
        </div>
        <LoyaltyCard />
      </section>
      <section className="shell split featured-work featured-secondary" aria-labelledby="finance-featured-title">
        <div>
          <p className="eyebrow">{t('studio.demo.badge')}</p>
          <h2 id="finance-featured-title">{t('studio.finance.title')}</h2>
          <p className="body-copy">{t('studio.finance.featured')}</p>
          <Link className="button button-primary" to="/projects/finance-tracker">{t('studio.finance.try')}</Link>
        </div>
        <FinanceSummary />
      </section>
      <section className="shell split featured-work featured-secondary" aria-labelledby="hub-featured-title">
        <div>
          <p className="eyebrow">{t('studio.demo.badge')}</p>
          <h2 id="hub-featured-title">{t('studio.hub.title')}</h2>
          <p className="body-copy">{t('studio.hub.featured')}</p>
          <Link className="button button-primary" to="/projects/unifiedlife-hub">{t('studio.hub.try')}</Link>
        </div>
        <HubSummary />
      </section>
      <section className="shell split featured-work featured-secondary" aria-labelledby="vault-featured-title">
        <div>
          <p className="eyebrow">{t('studio.demo.badge')}</p>
          <h2 id="vault-featured-title">{t('studio.vault.title')}</h2>
          <p className="body-copy">{t('studio.vault.featured')}</p>
          <Link className="button button-primary" to="/projects/legacy-vault">{t('studio.vault.try')}</Link>
        </div>
        <VaultSummary />
      </section>
      <section className="shell split featured-work featured-secondary" aria-labelledby="assets-featured-title">
        <div>
          <p className="eyebrow">{t('studio.demo.badge')}</p>
          <h2 id="assets-featured-title">{t('studio.assets.title')}</h2>
          <p className="body-copy">{t('studio.assets.featured')}</p>
          <Link className="button button-primary" to="/projects/asset-manager">{t('studio.assets.try')}</Link>
        </div>
        <AssetSummary />
      </section>
      <section className="shell section" aria-labelledby="concepts">
        <h2 id="concepts">{t('studio.work.concepts')}</h2>
        <p className="body-copy">{t('projects.intro')}</p>
        <div className="card-grid">
          {concepts.map(([key, image]) => {
            const title = t(`projects.${key}.title`);
            const features = t(`projects.${key}.features`, { returnObjects: true });
            const imageUrl = `/images/${image}`;
            return (
              <article className="concept-card" key={key}>
                <img src={imageUrl} alt="" width="640" height="360" loading="lazy" decoding="async" />
                <div>
                  <span className="tag">{t('projects.conceptLabel')}</span>
                  <h3>{title}</h3>
                  <p>{t(`projects.${key}.desc`)}</p>
                  <details>
                    <summary>{t('projects.moreInfo')}</summary>
                    <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                  </details>
                  <a className="text-link" href={imageUrl} target="_blank" rel="noopener noreferrer" aria-label={t('projects.screenshotLabel', { title })}>{t('projects.screenshot')}</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
