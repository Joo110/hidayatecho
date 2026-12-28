import { lazy } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LANGUAGES } from '@/i18n/languages';
import { SiteLayout } from '@/layouts/SiteLayout';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const AboutPage = lazy(() => import('@/pages/About/AboutPage'));
const StatementPage = lazy(() => import('@/pages/About/StatementPage'));
const CapabilitiesPage = lazy(() => import('@/pages/Capabilities/CapabilitiesPage'));
const CapabilityDetailPage = lazy(() => import('@/pages/Capabilities/CapabilityDetailPage'));
const ServicesPage = lazy(() => import('@/pages/Services/ServicesPage'));
const NetworksPage = lazy(() => import('@/pages/Networks/NetworksPage'));
const InnovationPage = lazy(() => import('@/pages/Innovation/InnovationPage'));
const TrainingPage = lazy(() => import('@/pages/Training/TrainingPage'));
const TrainingDetailPage = lazy(() => import('@/pages/Training/TrainingDetailPage'));
const ProductsPage = lazy(() => import('@/pages/Products/ProductsPage'));
const ProductDetailPage = lazy(() => import('@/pages/Products/ProductDetailPage'));
const ProjectsPage = lazy(() => import('@/pages/Projects/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('@/pages/Projects/ProjectDetailPage'));
const IndustriesPage = lazy(() => import('@/pages/Industries/IndustriesPage'));
const PartnershipsPage = lazy(() => import('@/pages/Partnerships/PartnershipsPage'));
const NewsPage = lazy(() => import('@/pages/News/NewsPage'));
const NewsDetailPage = lazy(() => import('@/pages/News/NewsDetailPage'));
const CareersPage = lazy(() => import('@/pages/Careers/CareersPage'));
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'));
const LegalPage = lazy(() => import('@/pages/Legal/LegalPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));

function pageRoutes(prefix: string) {
  return [
    <Route key={`${prefix}-home`} index element={<HomePage />} />,
    <Route key={`${prefix}-about`} path="about" element={<AboutPage />} />,
    <Route key={`${prefix}-vision`} path="about/vision" element={<StatementPage kind="vision" />} />,
    <Route key={`${prefix}-mission`} path="about/mission" element={<StatementPage kind="mission" />} />,
    <Route key={`${prefix}-values`} path="about/values" element={<StatementPage kind="values" />} />,
    <Route key={`${prefix}-capabilities`} path="capabilities" element={<CapabilitiesPage />} />,
    <Route key={`${prefix}-capability`} path="capabilities/:slug" element={<CapabilityDetailPage />} />,
    <Route key={`${prefix}-services`} path="services" element={<ServicesPage />} />,
    <Route key={`${prefix}-networks`} path="networks" element={<NetworksPage />} />,
    <Route key={`${prefix}-innovation`} path="innovation" element={<InnovationPage />} />,
    <Route key={`${prefix}-training`} path="training" element={<TrainingPage />} />,
    <Route key={`${prefix}-program`} path="training/:slug" element={<TrainingDetailPage />} />,
    <Route key={`${prefix}-products`} path="products" element={<ProductsPage />} />,
    <Route key={`${prefix}-product`} path="products/:slug" element={<ProductDetailPage />} />,
    <Route key={`${prefix}-projects`} path="projects" element={<ProjectsPage />} />,
    <Route key={`${prefix}-project`} path="projects/:slug" element={<ProjectDetailPage />} />,
    <Route key={`${prefix}-industries`} path="industries" element={<IndustriesPage />} />,
    <Route key={`${prefix}-partnerships`} path="partnerships" element={<PartnershipsPage />} />,
    <Route key={`${prefix}-news`} path="news" element={<NewsPage />} />,
    <Route key={`${prefix}-news-item`} path="news/:slug" element={<NewsDetailPage />} />,
    <Route key={`${prefix}-careers`} path="careers" element={<CareersPage />} />,
    <Route key={`${prefix}-contact`} path="contact" element={<ContactPage />} />,
    <Route key={`${prefix}-privacy`} path="privacy" element={<LegalPage kind="privacy" />} />,
    <Route key={`${prefix}-terms`} path="terms" element={<LegalPage kind="terms" />} />,
    <Route key={`${prefix}-not-found`} path="*" element={<NotFoundPage />} />,
  ];
}

function LegacyArabicRedirect() {
  const { pathname, search, hash } = useLocation();
  const target = pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
  return <Navigate to={{ pathname: target, search, hash }} replace />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="ar/*" element={<LegacyArabicRedirect />} />
      <Route element={<SiteLayout />}>
        {LANGUAGES.map((language) =>
          language.prefix ? (
            <Route key={language.code} path={language.prefix.slice(1)}>
              {pageRoutes(language.code)}
            </Route>
          ) : (
            pageRoutes(language.code)
          ),
        )}
      </Route>
    </Routes>
  );
}
