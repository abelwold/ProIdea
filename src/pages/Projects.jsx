import { createElement } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiArchive, FiArrowUpRight, FiAward, FiCloud, FiGrid, FiPackage, FiUsers, FiTrendingUp } from 'react-icons/fi';
import PageIntro from '../components/PageIntro';
import LoyaltyCard from '../components/LoyaltyCard';

const demos = [
  { key: 'finance', route: 'finance-tracker', Icon: FiTrendingUp },
  { key: 'hub', route: 'unifiedlife-hub', Icon: FiGrid },
  { key: 'vault', route: 'legacy-vault', Icon: FiArchive },
  { key: 'assets', route: 'asset-manager', Icon: FiPackage },
  { key: 'milestone', route: 'milestone-tracker', Icon: FiAward },
  { key: 'tree', route: 'family-tree', Icon: FiUsers },
  { key: 'cloud', route: 'private-cloud', Icon: FiCloud },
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
      <section className="shell section" aria-labelledby="project-gallery">
        <h2 id="project-gallery">{t('studio.work.gallery')}</h2>
        <p className="body-copy">{t('studio.work.galleryIntro')}</p>
        <div className="card-grid demo-gallery">
          {demos.map(({ key, route, Icon }) => (
            <article key={key} className="surface demo-card">
              <span className="demo-card-icon">{createElement(Icon, { 'aria-hidden': true })}</span>
              <h3>{t('studio.' + key + '.title')}</h3>
              <p>{t('studio.' + key + '.featured')}</p>
              <Link className="text-link" to={'/projects/' + route}>{t('studio.' + key + '.try')} <FiArrowUpRight aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
