import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const projects = [
  { key: 'unifiedLife', image: 'unifiedlife-demo.png' },
  { key: 'financeTracker', image: 'Smart_Finance_Tracker.png' },
  { key: 'legacyVault', image: 'Legacy_Vault.png' },
  { key: 'assetManager', image: 'Asset_Manager.png' },
  { key: 'milestoneTracker', image: 'Milestone_Tracker.png' },
  { key: 'familyTree', image: 'Family_Tree_Viewer.png' },
  { key: 'cloudDashboard', image: 'Private_Cloud_Dashboard.png' },
];

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section className="bg-white px-5 py-14 text-gray-900 dark:bg-gray-900 dark:text-gray-100 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold tracking-tight text-indigo-950 dark:text-indigo-200">{t('projects.sectionTitle')}</h1>
        <p className="mb-9 mt-3 max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">{t('projects.intro')}</p>

        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ key, image }) => {
            const title = t(`projects.${key}.title`);
            const features = t(`projects.${key}.features`, { returnObjects: true });
            const imageUrl = `/images/${image}`;

            return (
              <article key={key} className="overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-50/60 dark:border-gray-700 dark:bg-gray-800">
                <img src={imageUrl} alt="" loading="lazy" className="aspect-video w-full bg-indigo-100 object-cover object-top dark:bg-gray-700" />
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">{t('projects.conceptLabel')}</p>
                  <h2 className="mt-2 text-xl font-bold">{title}</h2>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">{t(`projects.${key}.desc`)}</p>
                  <details className="mt-4">
                    <summary className="cursor-pointer rounded text-sm font-semibold text-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-indigo-300">{t('projects.moreInfo')}</summary>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-gray-700 dark:text-gray-300">
                      {features.map(feature => <li key={feature}>{feature}</li>)}
                    </ul>
                  </details>
                  <a href={imageUrl} target="_blank" rel="noopener noreferrer" aria-label={t('projects.screenshotLabel', { title })} className="mt-4 inline-flex rounded text-sm font-semibold text-indigo-700 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-indigo-300">
                    {t('projects.screenshot')}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <Link to="/contact" className="mt-9 inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{t('buttons.contact')}</Link>
      </div>
    </section>
  );
}
