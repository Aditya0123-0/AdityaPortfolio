import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, lazy, Suspense } from "react";
import { PublicLayout } from "./components/layout/PublicLayout";
import { Seo } from "./components/seo/Seo";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { PageLoader } from "./components/ui";
import { ProtectedAdminRoute } from "./components/routing/ProtectedAdminRoute";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ErrorPage } from "./pages/ErrorPage";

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

function withRouteAnimation(element: React.ReactNode) {
  return <RouteAnimator>{element}</RouteAnimator>;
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
              <Route index element={withRouteAnimation(<HomePage />)} />
              <Route path="/services" element={withRouteAnimation(<ServicesPage />)} />
              <Route path="/portfolio" element={withRouteAnimation(<PortfolioPage />)} />
              <Route path="/project/:slug" element={withRouteAnimation(<ProjectDetailPage />)} />
              <Route path="/pricing" element={withRouteAnimation(<PricingPage />)} />
              <Route path="/blog" element={withRouteAnimation(<BlogPage />)} />
              <Route path="/blog/:slug" element={withRouteAnimation(<BlogDetailPage />)} />
              <Route path="/about" element={withRouteAnimation(<AboutPage />)} />
              <Route path="/contact" element={withRouteAnimation(<ContactPage />)} />
            </Route>

            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route element={<ProtectedAdminRoute />}>
              <Route path="/admin" element={withRouteAnimation(<AdminPage />)} />
              <Route path="/admin/projects" element={withRouteAnimation(<AdminPage />)} />
              <Route path="/admin/blogs" element={withRouteAnimation(<AdminPage />)} />
              <Route path="/admin/testimonials" element={withRouteAnimation(<AdminPage />)} />
              <Route path="/admin/leads" element={withRouteAnimation(<AdminPage />)} />
              <Route path="/admin/settings" element={withRouteAnimation(<AdminPage />)} />
            </Route>

            <Route path="/error" element={<ErrorPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </>
  );
}
