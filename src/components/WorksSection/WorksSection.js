import React from 'react';
import Slider from 'react-slick';
import { works, worksSettings } from '../../data/constants';
import {
  WorksContainer,
  WorksInnerContainer,
  WorksTitle,
  SliderContainer,
  SlideItem,
  WorkCard,
  WorkImage
} from './worksStyles';

const WorksSection = ({ worksRef, isSmallMobile, isMobile }) => {
  return (
    <WorksContainer 
      ref={worksRef}
      issmallmobile={isSmallMobile}
      ismobile={isMobile}
    >
      <WorksInnerContainer
        issmallmobile={isSmallMobile}
        ismobile={isMobile}
      >
        <WorksTitle 
          issmallmobile={isSmallMobile}
          ismobile={isMobile}
        >
          أعمالنا
        </WorksTitle>

        <SliderContainer>
          <Slider {...worksSettings}>
            {works.map((img, i) => (
              <SlideItem key={i}>
                <WorkCard>
                  <WorkImage 
                    component="img" 
                    height={isSmallMobile ? "160" : isMobile ? "200" : "220"} 
                    image={img}
                  />
                </WorkCard>
              </SlideItem>
            ))}
          </Slider>
        </SliderContainer>
      </WorksInnerContainer>
    </WorksContainer>
  );
};

export default WorksSection;