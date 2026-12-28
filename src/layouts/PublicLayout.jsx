import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import CloudReminder from '../components/ui/CloudReminder';
import CoodleyAI from '../components/ui/CoodleyAI';
import Footer from '../components/layout/Footer';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function PublicLayout() {
  useScrollReveal();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <CloudReminder />
        <Outlet />
      </main>
      <Footer />
      <CoodleyAI />
    </>
  );
}
