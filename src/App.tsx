import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { LanguageProvider } from './contexts/LanguageContext';

import ViewerPage from './pages/ViewerPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import PageTransition from './components/common/PageTransition';
import ChatbotIcon from './components/chat/ChatbotIcon';
import GlobalThemeSelector from './components/common/GlobalThemeSelector';

import DevicesPage from './pages/DevicesPage';
import PrivacyPage from './data/PrivacyPage';
import { ConsentGate, EmergencyLine } from './data/consent';
import { Button, Card, Page } from './ui';
import ToolsPage from './pages/ToolsPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import BMIPage from './pages/BMIPage';
import WaterTrackerPage from './pages/WaterTrackerPage';
import MedicationsPage from './pages/MedicationsPage';
import WorkoutPage from './pages/WorkoutPage';
import MenstruationPage from './pages/MenstruationPage';
import MentalWellnessPage from './pages/MentalWellnessPage';
import ReportDecoderPage from './pages/ReportDecoderPage';
import AchievementsPage from './pages/AchievementsPage';
import HabitTrackerPage from './pages/HabitTrackerPage';
import NearbyHospitalsPage from './pages/NearbyHospitalsPage';
import AIMoodCompanionPage from './pages/AIMoodCompanionPage';
import AIAssistantPage from './pages/AIAssistantPage';
import EmergencyContactsPage from './pages/EmergencyContactsPage';
import WelcomePage from './pages/WelcomePage';
import AIDoctorBookingPage from './pages/AIDoctorBookingPage';

// The blood page belongs to another part. This finds it if present, so the build works either way.
const bloodModules = import.meta.glob<{ default: React.ComponentType }>('./pages/Blood*.tsx', { eager: true });
const BloodPage = Object.values(bloodModules)[0]?.default;
const BloodMissing = () => <Page title="Blood"><Card><p>This page is not available yet. For blood in an emergency, call the hospital or its blood bank.</p><EmergencyLine /></Card></Page>;

// Signed in and has agreed to health data processing.
const Gated = ({ children }: { children: React.ReactNode }) => <ProtectedRoute><ConsentGate><PageTransition>{children}</PageTransition></ConsentGate></ProtectedRoute>;

const AppRoutes: React.FC = () => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public — Landing page (home) */}
          <Route
            path="/"
            element={
              isLoading ? null : user ? (
                localStorage.getItem('arogya_hasSeenWelcome') ? <Navigate to="/dashboard" replace /> : <Navigate to="/welcome" replace />
              ) : <PageTransition><LandingPage /></PageTransition>
            }
          />

          {/* Public — Login / Signup */}
          <Route
            path="/login"
            element={
              isLoading ? null : user ? (
                localStorage.getItem('arogya_hasSeenWelcome') ? <Navigate to="/dashboard" replace /> : <Navigate to="/welcome" replace />
              ) : <PageTransition><LoginPage /></PageTransition>
            }
          />

          {/* Welcome / Onboarding screen */}
          <Route path="/viewer/:kind" element={<ViewerPage />} />
          <Route path="/welcome" element={<ProtectedRoute><PageTransition><WelcomePage /></PageTransition></ProtectedRoute>} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <Gated><Dashboard /></Gated>
          } />
          <Route path="/bmi" element={<Gated><BMIPage /></Gated>} />
          <Route path="/water-tracker" element={<Gated><WaterTrackerPage /></Gated>} />
          <Route path="/medications" element={<Gated><MedicationsPage /></Gated>} />
          <Route path="/workout" element={<Gated><WorkoutPage /></Gated>} />
          <Route path="/menstruation" element={<Gated><MenstruationPage /></Gated>} />
          <Route path="/mental-health" element={<Gated><MentalWellnessPage /></Gated>} />
          <Route path="/reports" element={<Gated><ReportDecoderPage /></Gated>} />
          <Route path="/achievements" element={<Gated><AchievementsPage /></Gated>} />
          <Route path="/habit-tracker" element={<Gated><HabitTrackerPage /></Gated>} />
          <Route path="/nearby" element={<ProtectedRoute><PageTransition><NearbyHospitalsPage /></PageTransition></ProtectedRoute>} />
          <Route path="/ai-assistant" element={<Gated><AIAssistantPage /></Gated>} />
          <Route path="/ai-mood-companion" element={<Gated><AIMoodCompanionPage /></Gated>} />
          <Route path="/emergency-contacts" element={<ProtectedRoute><PageTransition><EmergencyContactsPage /></PageTransition></ProtectedRoute>} />
          <Route path="/doctor-booking" element={<Gated><AIDoctorBookingPage /></Gated>} />

          <Route path="/devices" element={<Gated><DevicesPage /></Gated>} />
          <Route path="/blood" element={<Gated>{BloodPage ? <BloodPage /> : <BloodMissing />}</Gated>} />
          {/* Not behind consent: people must be able to download or delete without agreeing. */}
          <Route path="/privacy" element={<ProtectedRoute><PageTransition><PrivacyPage /></PageTransition></ProtectedRoute>} />
          <Route path="/tools" element={<ToolsPage />} />

          {/* Catch-all → redirect to root */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      {/* Global floating elements */}
      {user && <ChatbotIcon />}
      <GlobalThemeSelector />
    </>
  );
};

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <Page title="Something went wrong">
        <Card>
          <p className="mb-3">Reload the page. If it keeps happening, try again later.</p>
          <Button onClick={() => window.location.assign('/dashboard')}>Return to dashboard</Button>
          <EmergencyLine />
        </Card>
      </Page>
    );
  }
}

function App() {
  return (
    <AppErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </LanguageProvider>
    </AppErrorBoundary>
  );
}

export default App;
