import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ObjectivePage from './pages/ObjectivePage';
import FacultyPage from './pages/FacultyPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

// New enhanced Batch module
import BatchDashboard from './pages/batch/BatchDashboard';
import BatchDetailPage from './pages/batch/BatchDetailPage';

// Wrapper: hides global Footer on batch detail pages (they have their own footer)
function Layout() {
  const { pathname } = useLocation();
  const isBatchDetail = /^\/batch\/.+/.test(pathname);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/objective" element={<ObjectivePage />} />
          <Route path="/faculty" element={<FacultyPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/batch" element={<BatchDashboard />} />
          <Route path="/batch/:year" element={<BatchDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {!isBatchDetail && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            borderRadius: '10px',
            background: '#011F65',
            color: '#fff',
            border: '1px solid rgba(32,120,207,0.35)',
          },
          success: { iconTheme: { primary: '#2078CF', secondary: '#fff' } },
          error: { style: { background: '#7A1F1F', border: '1px solid rgba(220,80,80,0.4)' } },
        }}
      />
      <Layout />
    </BrowserRouter>
  );
}
