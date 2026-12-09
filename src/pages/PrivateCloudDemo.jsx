import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiFileText, FiFolder } from 'react-icons/fi';
import PageIntro from '../components/PageIntro';
import DemoAside from '../components/DemoAside';
import { cloudFolders, visibleCloudFiles } from '../lib/project-demos';

export default function PrivateCloudDemo() {
  const { t } = useTranslation();
  const copy = key => t('studio.cloud.' + key);
  const [role, setRole] = useState('owner');
  const [folder, setFolder] = useState('projects');
  const [search, setSearch] = useState('');
  const [preview, setPreview] = useState(null);
  const files = visibleCloudFiles(folder, role, search);
  const selected = files.find(file => file.id === preview);

  return (
    <>
      <PageIntro label={t('studio.demo.badge')} title={copy('title')} description={copy('description')} />
      <div className="shell demo-workspace">
        <section className="surface" aria-labelledby="cloud-heading">
          <div className="finance-top"><h2 id="cloud-heading">{copy('library')}</h2><span className="tag">{t('studio.work.fictional')}</span></div>
          <div className="demo-controls">
            <div className="field">
              <label htmlFor="cloud-role">{copy('role')}</label>
              <select id="cloud-role" value={role} onChange={event => { setRole(event.target.value); setPreview(null); }}>
                {['owner', 'teammate'].map(key => <option key={key} value={key}>{copy('roles.' + key)}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="cloud-search">{copy('search')}</label>
              <input id="cloud-search" type="search" autoComplete="off" maxLength="70" value={search} onChange={event => { setSearch(event.target.value); setPreview(null); }} />
            </div>
          </div>
          <div className="cloud-folders" role="group" aria-label={copy('chooseFolder')}>
            {cloudFolders.map(key => <button type="button" key={key} className="button button-outline" aria-pressed={folder === key}
              onClick={() => { setFolder(key); setSearch(''); setPreview(null); }}><FiFolder aria-hidden="true" /> {copy('folders.' + key)}</button>)}
          </div>
          <p className="demo-count" role="status">{t('studio.cloud.count', { count: files.length })}</p>
          {files.length ? (
            <ul className="cloud-files">
              {files.map(file => (
                <li key={file.id}>
                  <button type="button" className="button button-outline cloud-file" aria-expanded={file.id === preview}
                    onClick={() => setPreview(current => current === file.id ? null : file.id)}>
                    <FiFileText aria-hidden="true" /><span>{file.filename}</span><small className="tag">{copy('access.' + file.access)}</small>
                  </button>
                  {file.id === selected?.id && <p className="cloud-preview">{copy('files.' + file.id)}</p>}
                </li>
              ))}
            </ul>
          ) : <p className="cloud-preview">{copy('empty')}</p>}
        </section>
        <DemoAside project="cloud" service="customFeature" />
      </div>
    </>
  );
}
