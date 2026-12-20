import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { PageLayout } from './components/layout/PageLayout';
import { HomePage } from './pages/HomePage';
import { SchoolPartnershipPage } from './pages/SchoolPartnershipPage';
import { OfflineCoursesPage } from './pages/OfflineCoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ContactPage } from './pages/ContactPage';
import { FaqsPage } from './pages/FaqsPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SchoolOverviewBrochure } from './pages/SchoolOverviewBrochure';
import { CourseSyllabusBrochure } from './pages/CourseSyllabusBrochure';
import { EnquiryDrawerProvider } from './context/EnquiryDrawerContext';
import { QuickEnquiryDrawer } from './components/forms/QuickEnquiryDrawer';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <EnquiryDrawerProvider>
        <BrowserRouter>
          <ScrollHandler />
          <Routes>
            <Route path="/brochure/school-overview" element={<SchoolOverviewBrochure />} />
            <Route path="/brochure/course-syllabus" element={<CourseSyllabusBrochure />} />
            <Route
              path="*"
              element={
                <PageLayout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/schools" element={<SchoolPartnershipPage />} />
                    <Route path="/courses" element={<OfflineCoursesPage />} />
                    <Route path="/courses/:slug" element={<CourseDetailPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="/resources/:slug" element={<ArticleDetailPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/faqs" element={<FaqsPage />} />
                    <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
                    <Route path="/terms" element={<LegalPage mode="terms" />} />
                    <Route path="/admin" element={<AdminPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </PageLayout>
              }
            />
          </Routes>
          <QuickEnquiryDrawer />
        </BrowserRouter>
      </EnquiryDrawerProvider>
    </ErrorBoundary>
  );
}
