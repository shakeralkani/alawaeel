import React from 'react';
import { Container, Grid } from '@mui/material';
import { features } from '../../data/constants';
import {
  FeaturesContainer,
  FeaturesTitle,
  FeatureGridItem,
  FeatureBox,
  FeatureImageContainer,
  FeatureImage,
  FeatureTitle,
  FeatureDescription
} from './featuresStyles';

const FeaturesSection = ({ isSmallMobile, isMobile }) => {
  return (
    <FeaturesContainer 
      issmallmobile={isSmallMobile}
      ismobile={isMobile}
    >
      <Container>
        <FeaturesTitle 
          issmallmobile={isSmallMobile}
          ismobile={isMobile}
        >
          ميزاتنا
        </FeaturesTitle>

        <Grid container spacing={isSmallMobile ? 0.5 : isMobile ? 1 : 2} justifyContent="center" alignItems="stretch">
          {features.map((feature, index) => (
            <Grid 
              key={index} 
              item xs={6} sm={6} md={3} 
            >
              <FeatureGridItem issmallmobile={isSmallMobile}>
                <FeatureBox
                  issmallmobile={isSmallMobile}
                  ismobile={isMobile}
                >
                  <FeatureImageContainer
                    issmallmobile={isSmallMobile}
                    ismobile={isMobile}
                  >
                    <FeatureImage 
                      src={feature.image}
                      alt={`ميزة ${index + 1}`}
                    />
                  </FeatureImageContainer>
                  
                  <FeatureTitle
                    issmallmobile={isSmallMobile}
                    ismobile={isMobile}
                  >
                    {feature.title}
                  </FeatureTitle>
                  
                  <FeatureDescription
                    issmallmobile={isSmallMobile}
                    ismobile={isMobile}
                  >
                    {feature.description}
                  </FeatureDescription>
                </FeatureBox>
              </FeatureGridItem>
            </Grid>
          ))}
        </Grid>
      </Container>
    </FeaturesContainer>
  );
};

export default FeaturesSection;