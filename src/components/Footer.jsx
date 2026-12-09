import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <div>
          <Link className="wordmark" to="/"><span className="monogram" aria-hidden="true">AN</span>Abel Nerea</Link>
          <p>{t('studio.footer.line')}</p>
        </div>
        <nav aria-label={t('footer.quickLinks')} className="footer-links">
          <Link to="/projects">{t('studio.nav.projects')}</Link>
          <Link to="/pricing">{t('studio.nav.pricing')}</Link>
          <Link to="/about">{t('studio.nav.about')}</Link>
          <Link to="/contact">{t('studio.nav.contact')}</Link>
        </nav>
        <div className="footer-links">
          <a href="mailto:abenerea@gmail.com">abenerea@gmail.com</a>
          <a href="https://www.linkedin.com/in/abel-nerea-074240176/" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/abelwold" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <div className="shell footer-note">© {new Date().getFullYear()} Abel Nerea</div>
    </footer>
  );
}
