import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { contactFor } from '../data/services';

export default function DemoAside({ project, service = 'adminDashboard' }) {
  const { t } = useTranslation();
  const copy = key => t('studio.' + project + '.' + key);
  return (
    <aside className="surface demo-side">
      <h2>{copy('scenario')}</h2>
      <p>{copy('hint')}</p>
      <p className="aside-note">{copy('boundary')}</p>
      <Link className="button button-primary" to={contactFor(service)}>{t('studio.work.inquire')}</Link>
    </aside>
  );
}
