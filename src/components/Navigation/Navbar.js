import React from 'react';
import { Button, Box, Container } from '@mui/material';
import { useStyles } from './navbarStyles';
import { navItems } from '../../data/constants';

const Navbar = ({ scrollToSection, homeRef, aboutRef, servicesRef, worksRef, contactRef, isSmallMobile, isMobile }) => {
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
    <Box className={classes.navbarContainer}>
      <Container maxWidth="lg">
        <Box className={classes.navbar}>
          {navItems.map((item) => (
            <Button
              key={item.name}
              onClick={() => scrollToSection(getRef(item.ref))}
              className={classes.navButton}
            >
              {item.name}
            </Button>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Navbar;