import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../pages/Home";
import ScrollManager from "./ScrollManager";

const About = lazy(() => import("../pages/About"));
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("../pages/TermsOfService"));
const DeleteAccount = lazy(() => import("../pages/DeleteAccount"));

const AppRoute = () => {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Suspense fallback={<div className="min-h-screen bg-cream" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoute;
