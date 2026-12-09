import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const services = ['websites', 'dashboards', 'loyalty'];
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:focus-visible:outline-indigo-300';

function ContactLink({ children }) {
  return (
    <Link to="/contact" className={`inline-flex min-h-12 items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 ${focus}`}>
      {children}
    </Link>
  );
}

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <section className="bg-gradient-to-br from-indigo-100 via-indigo-50 to-white px-5 py-16 text-gray-900 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-900 dark:text-gray-100 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">{t('hero.eyebrow')}</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-indigo-950 dark:text-white sm:text-5xl lg:text-6xl">
              {t('hero.headline')}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">{t('hero.description')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ContactLink>{t('buttons.contact')}</ContactLink>
              <Link to="/projects" className={`inline-flex min-h-12 items-center justify-center rounded-xl border border-indigo-300 bg-white/70 px-6 py-3 font-semibold text-indigo-800 hover:bg-white dark:border-indigo-700 dark:bg-gray-900 dark:text-indigo-200 ${focus}`}>
                {t('buttons.projects')}
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-indigo-100 bg-white/90 p-6 shadow-sm dark:border-indigo-900 dark:bg-gray-900 sm:p-8">
            <h2 className="text-2xl font-bold">{t('home.processTitle')}</h2>
            <ol className="mt-5 space-y-4">
              {['scope', 'build', 'launch'].map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">{index + 1}</span>
                  <span className="pt-0.5 text-gray-700 dark:text-gray-300">{t(`home.process.${step}`)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-title" className="bg-white px-5 py-14 text-gray-900 dark:bg-gray-900 dark:text-gray-100 sm:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 id="services-title" className="text-3xl font-bold tracking-tight">{t('home.servicesTitle')}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {services.map(service => (
              <article key={service} className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="text-xl font-semibold text-indigo-900 dark:text-indigo-200">{t(`home.services.${service}.title`)}</h3>
                <p className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">{t(`home.services.${service}.description`)}</p>
              </article>
            ))}
          </div>
          <Link to="/pricing" className={`mt-5 inline-flex rounded font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300 ${focus}`}>{t('buttons.pricing')}</Link>
        </div>
      </section>

      <section className="bg-indigo-50 px-5 py-12 text-gray-900 dark:bg-indigo-950 dark:text-gray-100 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">{t('home.ctaTitle')}</h2>
            <p className="mt-2 text-gray-700 dark:text-gray-300">{t('home.ctaDescription')}</p>
          </div>
          <ContactLink>{t('buttons.contact')}</ContactLink>
        </div>
      </section>
    </>
  );
}
