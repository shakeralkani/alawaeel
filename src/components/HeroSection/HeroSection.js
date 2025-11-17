import Navbar from '../Navigation/Navbar';
import {
  HeroContainer,
  TopRightImage,
  ColorImage,
  LeftImage,
  HeroContent,
  HeroTitle,
  HeroButton
} from './heroStyles';

const HeroSection = ({ 
  homeRef, 
  aboutRef, 
  servicesRef, 
  worksRef, 
  contactRef, 
  scrollToSection, 
  isSmallMobile, 
  isMobile, 
  isTablet 
}) => {
  return (
    <HeroContainer
      ref={homeRef}
      ismobile={isMobile}
    >
      <Navbar 
        scrollToSection={scrollToSection}
        homeRef={homeRef}
        aboutRef={aboutRef}
        servicesRef={servicesRef}
        worksRef={worksRef}
        contactRef={contactRef}
        isSmallMobile={isSmallMobile}
        isMobile={isMobile}
      />

      <TopRightImage 
        issmallmobile={isSmallMobile}
        ismobile={isMobile}
      >
        <img 
          src="/Images/logorit.png"
          alt="Decoration"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
          }}
        />
      </TopRightImage>

      <ColorImage 
        issmallmobile={isSmallMobile}
        ismobile={isMobile}
        istablet={isTablet}
      >
        <img 
          src="/Images/colorr.png"
          alt="Decoration"
          style={{
            width: 'auto',
            height: '100%',
            maxWidth: 'none',
            objectFit: 'cover',
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
            marginRight: isSmallMobile ? '-50px' : isMobile ? '-80px' : '-120px'
          }}
        />
      </ColorImage>

      <LeftImage 
        issmallmobile={isSmallMobile}
        ismobile={isMobile}
        istablet={isTablet}
      >
        <img 
          src="/Images/leftl3.png"
          alt="Full Left Decoration"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))'
          }}
        />
      </LeftImage>

      <HeroContent 
        issmallmobile={isSmallMobile}
        ismobile={isMobile}
      >
        <HeroTitle 
          issmallmobile={isSmallMobile}
          ismobile={isMobile}
        >
          اجعل افكارك تنبض بالحياة مع خدماتنا المتنوعة 
        </HeroTitle>
        <HeroTitle 
          issmallmobile={isSmallMobile}
          ismobile={isMobile}
        >
          للطباعة والنشر !!
        </HeroTitle>
        <HeroButton
          variant="contained"
          issmallmobile={isSmallMobile}
          ismobile={isMobile}
        >
          استكشف الان
        </HeroButton>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroSection;