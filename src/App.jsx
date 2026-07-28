import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import RestaurantDetailPage from './pages/RestaurantDetailPage';
import MapPage from './pages/MapPage';
import AuthPage from './pages/AuthPage';
import UserDashboardPage from './pages/UserDashboardPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import ApplyVerificationPage from './pages/ApplyVerificationPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import CertificateVerifyPage from './pages/CertificateVerifyPage';
import BlogPage from './pages/BlogPage';
import AiAssistantPage from './pages/AiAssistantPage';
import ScrollToTop from './components/common/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/restaurant/:id" element={<RestaurantDetailPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/auth" element={<AuthPage />} />
            
            {/* User Routes */}
            <Route path="/dashboard" element={<UserDashboardPage />} />
            
            {/* Owner Routes */}
            <Route path="/owner-dashboard" element={<OwnerDashboardPage />} />
            <Route path="/apply-verification" element={<ApplyVerificationPage />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboardPage />} />
            
            {/* General Routes */}
            <Route path="/verify-certificate" element={<CertificateVerifyPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/ai-assistant" element={<AiAssistantPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
