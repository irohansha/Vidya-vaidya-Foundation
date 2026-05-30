import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import Hero, { WhatWeDo, CTABanner, TeamMembers, SimpleTestimonials } from "./Components/Hero";
import Navbar from "./Components/Navbar";
import About from "./Components/About";
import Footer from "./Components/Footer";
import Loader from "./Components/Loader";
import RouteAssist from "./Components/RouteAssist";
import SeoManager from "./Components/SeoManager";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import ScrollToTop from "./Components/ScrollToTop";

const AuthPage = lazy(() => import("./pages/AuthPage"));
const OtpPage = lazy(() => import("./pages/OtpPage"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Donate = lazy(() => import("./pages/Donate"));
const Payment = lazy(() => import("./pages/Payment"));
const JoinCommunity = lazy(() => import("./pages/JoinCommunity"));
const VolunteerForm = lazy(() => import("./pages/forms/VolunteerForm"));
const DonorForm = lazy(() => import("./pages/forms/DonorForm"));
const CorporateForm = lazy(() => import("./pages/forms/CorporateForm"));
const HospitalForm = lazy(() => import("./pages/forms/HospitalForm"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const OurMission = lazy(() => import("./pages/OurMission"));
const Partners = lazy(() => import("./pages/Partners"));
const GlobalHealthCare = lazy(() => import("./pages/GlobalHealthCare"));
const TechForGood = lazy(() => import("./pages/TechForGood"));
const PartnerDetail = lazy(() => import("./pages/PartnerDetail"));
const PhotoGallery = lazy(() => import("./pages/PhotoGallery"));
const VideoGallery = lazy(() => import("./pages/VideoGallery"));
const News = lazy(() => import("./pages/News"));
const Publishings = lazy(() => import("./pages/Publishings"));
const Contact = lazy(() => import("./pages/Contact"));
const OurVolunteers = lazy(() => import("./pages/OurVolunteers"));
const EducationSupport = lazy(() => import("./pages/EducationSupport"));
const NGO = lazy(() => import("./pages/NGO"));

function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhatWeDo />
      <TeamMembers />
      <CTABanner />
      <SimpleTestimonials />
      <Footer />
    </>
  );
}

function RouteFallback() {
  return (
    <div className="route-loader-shell" aria-live="polite">
      <div className="route-loader-card">
        <span className="route-loader-mark" />
        <strong>Preparing the next experience</strong>
        <p>Loading VidyaVaidya content for this page.</p>
      </div>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/donate" && location.pathname !== "/payment") {
      localStorage.removeItem("pending_donor_details");
      sessionStorage.removeItem("draft_donor_details");
    }
  }, [location.pathname]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div
        className={`fixed inset-0 transition-all duration-700 ${
          loading ? "opacity-100 pointer-events-auto" : "opacity-0 invisible pointer-events-none delay-300"
        }`}
        style={{ zIndex: 99999 }}
      >
        <Loader />
      </div>

      <ScrollToTop />
      <SeoManager />
      <RouteAssist />

      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/dashbaord" element={<Navigate to="/dashboard" replace />} />
          <Route path="/payment" element={<Payment />} />

          <Route path="/mission" element={<OurMission />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/partners/global-health-care" element={<GlobalHealthCare />} />
          <Route path="/partners/sairam-hospital" element={<PartnerDetail />} />
          <Route path="/partners/tech-for-good" element={<TechForGood />} />
          <Route path="/partners/charani-infotech" element={<PartnerDetail />} />
          <Route path="/partners/:slug" element={<PartnerDetail />} />
          <Route path="/PhotoGallery" element={<PhotoGallery />} />
          <Route path="/VideoGallery" element={<VideoGallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/publishings" element={<Publishings />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Ourvolunteers" element={<OurVolunteers />} />
          <Route path="/EducationSupport" element={<EducationSupport />} />
          <Route path="/NGO" element={<NGO />} />

          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route path="/join-community" element={<JoinCommunity />} />
          <Route path="/join/volunteer" element={<VolunteerForm />} />
          <Route path="/join/donor" element={<DonorForm />} />
          <Route path="/join/corporate" element={<CorporateForm />} />
          <Route path="/join/hospital" element={<HospitalForm />} />
        </Routes>
      </Suspense>
    </>
  );
}
