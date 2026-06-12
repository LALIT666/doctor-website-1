import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PraxisPage from './pages/PraxisPage';
import TestimonialsPage from './pages/TestimonialsPage';
import RatgeberPage from './pages/RatgeberPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ueber-mich" element={<AboutPage />} />
          <Route path="/leistungen" element={<ServicesPage />} />
          <Route path="/praxis" element={<PraxisPage />} />
          <Route path="/bewertungen" element={<TestimonialsPage />} />
          <Route path="/ratgeber" element={<RatgeberPage />} />
          <Route path="/kontakt" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
