import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MainLayout } from './components/MainLayout';
import { PortalLayout } from './components/PortalLayout';
import { ScrollToTop } from './components/ScrollToTop';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { Home } from './pages/Home';
import { Programs } from './pages/Programs';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Faculty } from './pages/Faculty';
import { Dashboard } from './pages/portal/Dashboard';
import { PortalCourses } from './pages/portal/Courses';
import { Progress } from './pages/portal/Progress';
import { CourseDetail } from './pages/portal/CourseDetail';

// Protected route wrapper for authenticated pages
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Main Website Routes */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="programs" element={<Programs />} />
        <Route path="course/:id" element={<CourseDetail />} />
        <Route path="faculty" element={<Faculty />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
      </Route>

      {/* Student Portal Routes */}
      <Route
        path="/portal"
        element={
          <ProtectedRoute>
            <PortalLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="courses" element={<PortalCourses />} />
        <Route path="course/:id" element={<CourseDetail />} />
        <Route path="progress" element={<Progress />} />
      </Route>

      {/* 404 Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <ScrollToTop />
        <ScrollToTopButton />
      </AuthProvider>
    </BrowserRouter>
  );
}