import { FiArchive, FiCamera, FiCompass, FiFileText } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

const tiles = [
  { key: 'trips', Icon: FiCompass },
  { key: 'documents', Icon: FiFileText },
  { key: 'memories', Icon: FiCamera },
];

export default function HubSummary() {
  const { t } = useTranslation();
  return (
    <div className="surface hub-preview">
      <div className="hub-preview-top">
        <span className="feature-icon"><FiArchive aria-hidden="true" /></span>
        <div><strong>{t('studio.hub.archiveTitle')}</strong><small>{t('studio.hub.sample')}</small></div>
      </div>
      <ul className="hub-preview-list">
        {tiles.map(tile => (
          <li key={tile.key}>
            <span className="hub-preview-icon"><tile.Icon aria-hidden="true" /></span>
            <span>{t(`studio.hub.sections.${tile.key}`)}</span>
            <span className="tag">{t('studio.hub.count', { count: 2 })}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
