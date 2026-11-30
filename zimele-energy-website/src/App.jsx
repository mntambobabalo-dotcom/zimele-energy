import { useCallback, useState } from 'react';
import FuelTicker from './features/fuel/FuelTicker.jsx';
import FuelDialog from './features/fuel/FuelDialog.jsx';
import Hero from './features/hero/Hero.jsx';
import MobileMenu from './components/layout/MobileMenu.jsx';
import Footer from './components/layout/Footer.jsx';
import ModelSection from './sections/ModelSection.jsx';
import ProcessSection from './sections/ProcessSection.jsx';
import InfrastructureSection from './sections/InfrastructureSection.jsx';
import PurposeSection from './sections/PurposeSection.jsx';
import ContactSection from './sections/ContactSection.jsx';
import ContactDialog from './features/contact/ContactDialog.jsx';
import { useFuelPrices } from './hooks/useFuelPrices.js';

export default function App() {
  // One modal owner prevents the menu, price panel and contact dialog stacking.
  const [modal, setModal] = useState(null);
  const [enquiryType, setEnquiryType] = useState('general');
  const closeModal = useCallback(() => setModal(null), []);
  const openEnquiry = useCallback((type) => {
    setEnquiryType(type);
    setModal('contact');
  }, []);
  const openContact = useCallback(() => openEnquiry('general'), [openEnquiry]);
  const openMenu = useCallback(() => setModal('menu'), []);
  const openFuel = useCallback(() => setModal('fuel'), []);
  const feed = useFuelPrices();
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top">
        <FuelTicker feed={feed} onOpen={openFuel} />
      </div>
      <main id="main" tabIndex={-1}>
        <Hero onMenu={openMenu} onContact={openContact} modalOpen={modal !== null} />
        <ContactSection onEnquiry={openEnquiry} />
        <ModelSection />
        <ProcessSection />
        <InfrastructureSection />
        <PurposeSection />
      </main>
      <Footer onContact={openContact} />
      <MobileMenu
        open={modal === 'menu'}
        onClose={closeModal}
        onContact={openContact}
        onFuel={openFuel}
      />
      <FuelDialog
        open={modal === 'fuel'}
        onClose={closeModal}
        feed={feed}
        onContact={openContact}
      />
      <ContactDialog
        open={modal === 'contact'}
        onClose={closeModal}
        type={enquiryType}
        onTypeChange={setEnquiryType}
      />
    </>
  );
}
