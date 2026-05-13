import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import SiteLayout from "@/app/SiteLayout";
import HomePage from "@/app/pages/HomePage";
import ServicesPage from "@/app/pages/ServicesPage";
import PricingPage from "@/app/pages/PricingPage";
import CalculatorPage from "@/app/pages/CalculatorPage";
import BlogPage from "@/app/pages/BlogPage";
import BlogPostPage from "@/app/pages/BlogPostPage";
import FAQPage from "@/app/pages/FAQPage";
import ContactPage from "@/app/pages/ContactPage";
import AboutPage from "@/app/pages/AboutPage";
import DashboardPage from "@/app/pages/DashboardPage";
import NotFoundPage from "@/app/pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
