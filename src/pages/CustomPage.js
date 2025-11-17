import React, { useRef } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import HeroSection from '../components/HeroSection/HeroSection';
import AboutSection from '../components/AboutSection/AboutSection';
import ServicesSection from '../components/ServicesSection/ServicesSection';
import WorksSection from '../components/WorksSection/WorksSection';
import FeaturesSection from '../components/FeaturesSection/FeaturesSection';
import ContactSection from '../components/ContactSection/ContactSection';
import FooterSection from '../components/FooterSection/FooterSection';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
export default function CustomPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery('(max-width:480px)');


  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const worksRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box sx={{ 
      direction: "rtl", 
      fontFamily: "sans-serif",
      overflowX: 'hidden', 
      width: '100%',
      maxWidth: '100%',
      margin: 0,
      padding: 0
    }}>
      <HeroSection
        homeRef={homeRef}
        aboutRef={aboutRef}
        servicesRef={servicesRef}
        worksRef={worksRef}
        contactRef={contactRef}
        scrollToSection={scrollToSection}
        isSmallMobile={isSmallMobile}
        isMobile={isMobile}
        isTablet={isTablet}
      />

      <AboutSection
        aboutRef={aboutRef}
        isSmallMobile={isSmallMobile}
        isMobile={isMobile}
      />

      <ServicesSection
        servicesRef={servicesRef}
        isSmallMobile={isSmallMobile}
        isMobile={isMobile}
      />

      <WorksSection
        worksRef={worksRef}
        isSmallMobile={isSmallMobile}
        isMobile={isMobile}
      />

      <FeaturesSection
        isSmallMobile={isSmallMobile}
        isMobile={isMobile}
      />

      <ContactSection
        contactRef={contactRef}
        isSmallMobile={isSmallMobile}
        isMobile={isMobile}
      />

      <FooterSection
        scrollToSection={scrollToSection}
        homeRef={homeRef}
        aboutRef={aboutRef}
        servicesRef={servicesRef}
        worksRef={worksRef}
        contactRef={contactRef}
        isSmallMobile={isSmallMobile}
        isMobile={isMobile}
      />
    </Box>
  );
}