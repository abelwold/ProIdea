import { useTranslation } from 'react-i18next';
import { FiArchive, FiClock, FiMail } from 'react-icons/fi';

export default function VaultSummary() {
  const { t } = useTranslation();
  return (
    <div className="surface vault-summary">
      <div className="vault-envelope">
        <FiArchive aria-hidden="true" />
        <div><h3>{t('studio.vault.items.letter.title')}</h3><p>{t('studio.vault.sample')}</p></div>
      </div>
      <ol className="vault-mini-steps">
        <li><FiClock aria-hidden="true" /> {t('studio.vault.miniSchedule')}</li>
        <li><FiMail aria-hidden="true" /> {t('studio.vault.miniReveal')}</li>
      </ol>
    </div>
  );
}
