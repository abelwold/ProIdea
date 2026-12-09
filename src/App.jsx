import { useEffect, useRef } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
import LoyaltyDemo from './pages/LoyaltyDemo';
import FinanceDemo from './pages/FinanceDemo';
import UnifiedLifeDemo from './pages/UnifiedLifeDemo';
import LegacyVaultDemo from './pages/LegacyVaultDemo';
import AssetManagerDemo from './pages/AssetManagerDemo';
import MilestoneDemo from './pages/MilestoneDemo';
import FamilyTreeDemo from './pages/FamilyTreeDemo';
import PrivateCloudDemo from './pages/PrivateCloudDemo';
import Pricing from './pages/Pricing';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageIntro from './components/PageIntro';

const pageNames = {
  '/': 'home', '/about': 'about', '/contact': 'contact',
  '/projects': 'projects', '/projects/loyalty-card': 'demo', '/projects/finance-tracker': 'finance', '/projects/unifiedlife-hub': 'hub', '/projects/legacy-vault': 'vault', '/projects/asset-manager': 'assets',
  '/projects/milestone-tracker': 'milestone', '/projects/family-tree': 'tree', '/projects/private-cloud': 'cloud', '/pricing': 'pricing',
};
const siteOrigin = 'https://pro-idea-abels-projects-56f2149c.vercel.app';

function NotFound() {
  const { t } = useTranslation();
  return (
    <PageIntro label="404" title={t('studio.notFound.title')} description={t('studio.notFound.description')}>
      <Link className="button button-primary" to="/">{t('studio.notFound.home')}</Link>
    </PageIntro>
  );
}

function SiteLayout() {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const page = Object.hasOwn(pageNames, normalizedPath) ? pageNames[normalizedPath] : 'notFound';
  const lastRoute = useRef(null);
  const mainRef = useRef(null);

  useEffect(() => {
    document.title = t(`studio.meta.${page}`);
    const mainCanonical = document.querySelector('link[rel="canonical"]');
    if (mainCanonical) {
      mainCanonical.href = siteOrigin + (page === 'notFound' ? '/' : normalizedPath);
    }
    const metaRobots = document.querySelector('meta[name="robots"]');
    if (metaRobots) {
      metaRobots.content = page === 'notFound' || window.location.origin !== siteOrigin ? 'noindex, nofollow' : 'index, follow';
    }
  }, [page, normalizedPath, t]);

  useEffect(() => {
    const next = pathname + hash;
    if (lastRoute.current !== null && lastRoute.current !== next) {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
        const heading = mainRef.current?.querySelector('h1');
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      }
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
    lastRoute.current = next;
  }, [pathname, hash]);

  return (
    <div className="site-frame">
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/loyalty-card" element={<LoyaltyDemo />} />
          <Route path="/projects/finance-tracker" element={<FinanceDemo />} />
          <Route path="/projects/unifiedlife-hub" element={<UnifiedLifeDemo />} />
          <Route path="/projects/legacy-vault" element={<LegacyVaultDemo />} />
          <Route path="/projects/asset-manager" element={<AssetManagerDemo />} />
          <Route path="/projects/milestone-tracker" element={<MilestoneDemo />} />
          <Route path="/projects/family-tree" element={<FamilyTreeDemo />} />
          <Route path="/projects/private-cloud" element={<PrivateCloudDemo />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return <BrowserRouter><SiteLayout /></BrowserRouter>;
}
