import Header from './components/Header';
import NavRail from './components/NavRail';
import BottomNav from './components/BottomNav';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Chambers from './components/Chambers';
// import Credentials from './components/Credentials';
import Appointment from './components/Appointment';
import Contact from './components/Contact';
import Faq from './components/Faq';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import { sectionIds } from './nav';
import { useActiveSection } from './hooks/useActiveSection';
import { useReveal } from './hooks/useReveal';

/**
 * Layout adapts by screen size (see styles.css):
 *  - phone  (< 768px):  compact app bar + Android-style bottom navigation & "More" sheet
 *  - tablet (768–1199): navigation rail on the left, like tablet apps
 *  - desktop (≥ 1200):  classic top navigation
 */
export default function App() {
  const active = useActiveSection(sectionIds);
  useReveal();
  return (
    <>
      <Header active={active} />
      <NavRail active={active} />
      <main>
        <Hero />
        <About />
        <Services />
        <Chambers />
        <Appointment />
        {/* <Credentials /> */}
        <Contact />
        <Faq />
      </main>
      <Footer />
      <FloatingContact />
      <BottomNav active={active} />
    </>
  );
}
