import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageIntro from '../components/PageIntro';

export default function About() {
  const { t } = useTranslation();

  return (
    <>
      <PageIntro label={t('studio.nav.about')} title={t('studio.about.title')} description={t('studio.about.intro')} />
      <section className="shell split section-tight">
        <div>
          <h2>{t('studio.about.workingTitle')}</h2>
          <p className="body-copy">{t('studio.about.working')}</p>
          <Link className="button button-primary" to="/contact">{t('studio.nav.contact')}</Link>
        </div>
        <div className="surface">
          <h2>{t('studio.about.backgroundTitle')}</h2>
          <ul className="plain-list">
            {['studies', 'testing', 'tools'].map(key => (
              <li key={key}><strong>{t(`studio.about.${key}.title`)}</strong><p>{t(`studio.about.${key}.text`)}</p></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
