import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyChooseSection from './components/WhyChooseSection';
import DoctorSection from './components/DoctorSection';
import GallstoneTypesSection from './components/GallstoneTypesSection';
import SurgeryInfoSection from './components/SurgeryInfoSection';
import SurgeryTypesSection from './components/SurgeryTypesSection';
import ComparisonTableSection from './components/ComparisonTableSection';
import MidCtaSection from './components/MidCtaSection';
import ServicesSection from './components/ServicesSection';
import VideoSection from './components/VideoSection';
import TestimonialSlider from './components/TestimonialSlider';
import FaqContactSection from './components/FaqContactSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <HeroSection />
      <WhyChooseSection />
      <DoctorSection />
      <GallstoneTypesSection />
      <SurgeryInfoSection />
      <SurgeryTypesSection />
      <ComparisonTableSection />
      <MidCtaSection />
      <ServicesSection />
      <VideoSection />
      <MidCtaSection />
      <TestimonialSlider />
      <FaqContactSection />
      <CtaSection />
      <Footer />
    </div>
  );
}

export default App;