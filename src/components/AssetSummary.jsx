import { FiHome, FiPackage } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

export default function AssetSummary() {
  const { t } = useTranslation();
  return (
    <div className="surface hub-preview">
      <div className="hub-preview-top"><FiPackage aria-hidden="true" /><div>
        <strong>{t('studio.assets.inventory')}</strong><small>{t('studio.assets.sample')}</small>
      </div></div>
      <ul className="hub-preview-list">
        <li><span className="hub-preview-icon"><FiHome aria-hidden="true" /></span><strong>{t('studio.assets.items.studio')}</strong><span className="tag">{t('studio.assets.owners.maya')}</span></li>
        <li><span className="hub-preview-icon"><FiPackage aria-hidden="true" /></span><strong>{t('studio.assets.items.piano')}</strong><span className="tag">{t('studio.assets.owners.shared')}</span></li>
      </ul>
    </div>
  );
}
