import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useStyles } from './footerStyles';
import { navItems } from '../../data/constants';

const FooterSection = ({ 
  scrollToSection, 
  homeRef, 
  aboutRef, 
  servicesRef, 
  worksRef, 
  contactRef, 
  isSmallMobile, 
  isMobile 
}) => {
  const classes = useStyles({ isSmallMobile, isMobile });

  const getRef = (refName) => {
    const refs = {
      homeRef,
      aboutRef,
      servicesRef,
      worksRef,
      contactRef
    };
    return refs[refName];
  };

  return (
    <Box className={classes.footerContainer}>  
      <Box className={classes.footerNavbar}>
        {navItems.map((item) => (
          <Button
            key={item.name}
            onClick={() => scrollToSection(getRef(item.ref))}
            className={classes.footerNavButton}
          >
            {item.name}
          </Button>
        ))}
      </Box>
      <Box className={classes.socialIcons}>
        <Box
          component="a"
          href="#"
          className={classes.telegramIcon}
        >
          <Typography className={classes.socialIconText}>
            TG
          </Typography>
        </Box>

        <Box
          component="a"
          href="#"
          className={classes.instagramIcon}
        >
          <Typography className={classes.socialIconText}>
            IG
          </Typography>
        </Box>

        <Box
          component="a"
          href="#"
          className={classes.facebookIcon}
        >
          <Typography className={classes.socialIconText}>
            FB
          </Typography>
        </Box>
      </Box>

      <Typography className={classes.copyright}>
        @2025 Awael. All rights reserved
      </Typography>

      <Box className={classes.footerLeftImage}>
        <img 
          src="/Images/lefte.png"
          alt="Footer Left"
          className={classes.footerImage}
        />
      </Box>

      <Box className={classes.footerRightImage}>
        <img 
          src="/Images/footerrt.png"
          alt="Footer Right"
          className={classes.footerRightImageImg}
        />
      </Box>

      <Box className={classes.footerCornerImage}>
        <img 
          src="/Images/zz2.png"
          alt="Footer Corner"
          className={classes.cornerImage}
        />
      </Box>
    </Box>
  );
};

export default FooterSection;