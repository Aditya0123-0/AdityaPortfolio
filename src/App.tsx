import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, lazy, Suspense } from "react";
import { PublicLayout } from "./components/layout/PublicLayout";
import { Seo } from "./components/seo/Seo";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { PageLoader } from "./components/ui";

const HomePage = lazy(() => import("./pages/HomePage").then((module) => ({ default: module.HomePage })));
const ServicesPage = lazy(() => import("./pages/ServicesPage").then((module) => ({ default: module.ServicesPage })));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage").then((module) => ({ default: module.PortfolioPage })));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage").then((module) => ({ default: module.ProjectDetailPage })));
const PricingPage = lazy(() => import("./pages/PricingPage").then((module) => ({ default: module.PricingPage })));
const BlogPage = lazy(() => import("./pages/BlogPage").then((module) => ({ default: module.BlogPage })));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage").then((module) => ({ default: module.BlogDetailPage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then((module) => ({ default: module.AboutPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((module) => ({ default: module.ContactPage })));
const AdminPage = lazy(() => import("./pages/AdminPage").then((module) => ({ default: module.AdminPage })));
const AdminLoginPage = lazy(() => import("./pages/AdminLoginPage").then((module) => ({ default: module.AdminLoginPage })));

function RouteAnimator({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen"
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <Seo />
      <AnimatePresence mode="wait">
        <Suspense fallback={<PageLoader />}>
          <Routes location={location} key={location.pathname}>
            <Route element={<PublicLayout />}>
              <Route
                index
                element={
                  <RouteAnimator>
                    <HomePage />
                  </RouteAnimator>
                }
              />
              <Route
                path="/services"
                element={
                  <RouteAnimator>
                    <ServicesPage />
                  </RouteAnimator>
                }
              />
              <Route
                path="/portfolio"
                element={
                  <RouteAnimator>
                    <PortfolioPage />
                  </RouteAnimator>
                }
              />
              <Route
                path="/projects/:slug"
                element={
                  <RouteAnimator>
                    <ProjectDetailPage />
                  </RouteAnimator>
                }
              />
              <Route
                path="/pricing"
                element={
                  <RouteAnimator>
                    <PricingPage />
                  </RouteAnimator>
                }
              />
              <Route
                path="/blog"
                element={
                  <RouteAnimator>
                    <BlogPage />
                  </RouteAnimator>
                }
              />
              <Route
                path="/blog/:slug"
                element={
                  <RouteAnimator>
                    <BlogDetailPage />
                  </RouteAnimator>
                }
              />
              <Route
                path="/about"
                element={
                  <RouteAnimator>
                    <AboutPage />
                  </RouteAnimator>
                }
              />
              <Route
                path="/contact"
                element={
                  <RouteAnimator>
                    <ContactPage />
                  </RouteAnimator>
                }
              />
            </Route>
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/*" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </>
  );
}
