import { makeStyles } from '@mui/styles';

export const useStyles = makeStyles((theme) => ({
  aboutContainer: {
    padding: ({ isSmallMobile, isMobile }) => 
      `${isSmallMobile ? 24 : isMobile ? 32 : 40}px 0`,
    textAlign: "center",
    position: 'relative',
    zIndex: 5,
    marginTop: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '-20px' : isMobile ? '-30px' : '-40px'
  },
  aboutTitle: {
    fontWeight: 1500,
    marginBottom: 24,
    position: 'relative',
    zIndex: 6,
    fontSize: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '1.1rem' : isMobile ? '1.25rem' : '1.5rem'
  },
  aboutText: {
    fontSize: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '0.8rem' : isMobile ? '0.9rem' : '1rem',
    lineHeight: 1.6,
    position: 'relative',
    zIndex: 6,
   
  }
}));