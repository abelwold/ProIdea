import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageIntro from '../components/PageIntro';
import LoyaltyCard from '../components/LoyaltyCard';
import { contactFor } from '../data/services';

export default function LoyaltyDemo() {
  const { t } = useTranslation();
  return (
    <>
      <PageIntro label={t('studio.demo.badge')} title={t('studio.demo.title')} description={t('studio.demo.description')} />
      <section className="shell split demo-section">
        <div>
          <h2>{t('studio.demo.instructionsTitle')}</h2>
          <ol className="instructions">
            <li>{t('studio.demo.step1')}</li>
            <li>{t('studio.demo.step2')}</li>
          </ol>
          <p className="aside-note">{t('studio.demo.boundary')}</p>
          <Link to={contactFor('punchCard')} className="button button-primary">{t('studio.demo.inquire')}</Link>
        </div>
        <LoyaltyCard interactive />
      </section>
    </>
  );
}
