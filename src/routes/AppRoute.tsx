import { BrowserRouter, Route, Routes } from "react-router";
import {
  About,
  DeleteAccount,
  Home,
  PrivacyPolicy,
  TermsOfService,
} from "../pages";
import ScrollManager from "./ScrollManager";

const AppRoute = () => {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/delete-account" element={<DeleteAccount />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoute;
