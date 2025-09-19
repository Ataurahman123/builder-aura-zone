import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";
import Services from "./pages/Services";
import Analytics from "./pages/Analytics";
import About from "./pages/About";
import NavigationBar from "@/components/NavigationBar";
import Footer from "@/components/Footer";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <NavigationBar />
        <RouteTransitions />
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

const RouteTransitions = () => {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Page><Index /></Page>} />
        <Route path="/dashboard" element={<Page><Dashboard /></Page>} />
        <Route path="/services" element={<Page><Services /></Page>} />
        <Route path="/analytics" element={<Page><Analytics /></Page>} />
        <Route path="/about" element={<Page><About /></Page>} />
        <Route path="*" element={<Page><NotFound /></Page>} />
      </Routes>
    </AnimatePresence>
  );
};

const Page = ({ children }: { children: ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
    {children}
  </motion.div>
);

createRoot(document.getElementById("root")!).render(<App />);
