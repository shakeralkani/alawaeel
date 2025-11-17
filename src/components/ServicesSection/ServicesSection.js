import React from 'react';
import { Container } from '@mui/material';
import Slider from 'react-slick';
import { services } from '../../data/constants';
import {
  ServicesContainer,
  ServicesTitle,
  SliderContainer,
  SlideItem,
  ServiceCard,
  ServiceImage,
  ServiceContent,
  ServiceTitle as StyledServiceTitle,
  ServiceDescription
} from './servicesStyles';

const ServicesSection = ({ servicesRef, isSmallMobile, isMobile }) => {
  const servicesSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    arrows: false,
    rtl: true,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <ServicesContainer 
      ref={servicesRef}
      issmallmobile={isSmallMobile}
      ismobile={isMobile}
    >
      <Container>
        <ServicesTitle 
          issmallmobile={isSmallMobile}
          ismobile={isMobile}
        >
          خدماتنا
        </ServicesTitle>

        <SliderContainer>
          <Slider {...servicesSettings}>
            {services.map((service, index) => (
              <SlideItem key={index}>
                <ServiceCard>
                  <ServiceImage 
                    component="img" 
                    height={isSmallMobile ? "160" : isMobile ? "200" : "240"} 
                    image={service.image}
                    alt={service.title}
                  />
                  <ServiceContent
                    issmallmobile={isSmallMobile}
                    ismobile={isMobile}
                  >
                    <StyledServiceTitle
                      issmallmobile={isSmallMobile}
                      ismobile={isMobile}
                    >
                      {service.title}
                    </StyledServiceTitle>
                    <ServiceDescription
                      issmallmobile={isSmallMobile}
                      ismobile={isMobile}
                    >
                      {service.description}
                    </ServiceDescription>
                  </ServiceContent>
                </ServiceCard>
              </SlideItem>
            ))}
          </Slider>
        </SliderContainer>
      </Container>
      <b></b>
      <br></br>
    </ServicesContainer>
    
  );
};

export default ServicesSection;