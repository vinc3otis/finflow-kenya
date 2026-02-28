import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "@/stores/useAuthStore";
import Index from "./pages/Index";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfileSetupPage from "./pages/ProfileSetupPage";
import SettingsPage from "./pages/SettingsPage";
import DebtPage from "./pages/DebtPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import NotFound from "./pages/NotFound";
import LandingPage from "./pages/LandingPage";
import WhatsAppOnboardingPopup from "./components/onboarding/WhatsAppOnboardingPopup";

const queryClient = new QueryClient();

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, hasCompletedSetup } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/landing" replace />;
  if (!hasCompletedSetup) return <Navigate to="/setup" replace />;
  return <>{children}</>;
};

const GuestOnly = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, hasCompletedSetup } = useAuthStore();
  if (isAuthenticated && hasCompletedSetup) return <Navigate to="/" replace />;
  if (isAuthenticated && !hasCompletedSetup) return <Navigate to="/setup" replace />;
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/landing" element={<GuestOnly><LandingPage /></GuestOnly>} />
          <Route path="/login" element={<GuestOnly><LoginPage /></GuestOnly>} />
          <Route path="/register" element={<GuestOnly><RegisterPage /></GuestOnly>} />
          <Route path="/setup" element={<ProfileSetupPage />} />
          <Route path="/" element={<AuthGuard><Index /></AuthGuard>} />
          <Route path="/settings" element={<AuthGuard><SettingsPage /></AuthGuard>} />
          <Route path="/debt" element={<AuthGuard><DebtPage /></AuthGuard>} />
          <Route path="/category/:slug" element={<AuthGuard><CategoryDetailPage /></AuthGuard>} />
          <Route path="/business/*" element={<Navigate to="/" replace />} />
          <Route path="/businesses" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <WhatsAppOnboardingPopup />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
