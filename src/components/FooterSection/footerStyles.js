import { makeStyles } from '@mui/styles';

export const useStyles = makeStyles((theme) => ({
  footerContainer: {
    backgroundColor: '#F7F7F7',
    minHeight: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '150px' : isMobile ? '200px' : '300px',
    width: '100%',
    maxWidth: '100%',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  footerNavbar: {
    display: 'flex', 
    justifyContent: 'center', 
    gap: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '0.5rem' : isMobile ? '1rem' : '4rem',
    flexWrap: 'wrap',
    borderRadius: '25px',
    padding: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '0.5rem 0.5rem' : isMobile ? '1rem 1rem' : '1.5rem 4rem',
    margin: '0 auto',
    maxWidth: 'fit-content',
    marginBottom: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '2rem' : isMobile ? '3rem' : '4rem',
    zIndex: 3,
    position: 'relative'
  },
  footerNavButton: {
    color: 'black !important',
    fontWeight: '600 !important',
    fontSize: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '10px' : isMobile ? '12px' : '16px',
    textDecoration: 'none !important',
    position: 'relative',
    minWidth: 'auto !important',
    padding: '0 !important',
    paddingLeft: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '0.3rem' : isMobile ? '0.5rem' : '2rem',
    paddingRight: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '0.3rem' : isMobile ? '0.5rem' : '2rem',
    backgroundColor: 'transparent !important',
    '&:hover': {
      background: 'transparent !important',
      color: '#19191aff !important',
      '&::after': {
        width: '100%',
        background: '#111111ff'
      }
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: '-3px',
      right: '0',
      width: '0%',
      height: '1px',
      background: 'black',
      transition: 'width 0.3s ease',
    }
  },
  socialIcons: {
    display: 'flex', 
    gap: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '1rem' : isMobile ? '2rem' : '3rem', 
    marginBottom: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '2rem' : isMobile ? '2rem' : '3rem',
    zIndex: 3,
    position: 'relative'
  },
  telegramIcon: {
    width: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '28px' : isMobile ? '32px' : '40px',
    height: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '28px' : isMobile ? '32px' : '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0088cc',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    '&:hover': {
      backgroundColor: '#0077b5',
      transform: 'translateY(-2px)'
    }
  },
  instagramIcon: {
    width: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '28px' : isMobile ? '32px' : '40px',
    height: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '28px' : isMobile ? '32px' : '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E4405F',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    '&:hover': {
      backgroundColor: '#D32D4F',
      transform: 'translateY(-2px)'
    }
  },
  facebookIcon: {
    width: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '28px' : isMobile ? '32px' : '40px',
    height: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '28px' : isMobile ? '32px' : '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1877F2',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    '&:hover': {
      backgroundColor: '#166FE5',
      transform: 'translateY(-2px)'
    }
  },
  socialIconText: {
    color: 'white', 
    fontSize: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '14px' : isMobile ? '16px' : '20px', 
    fontWeight: 'bold' 
  },
  copyright: {
    color: 'black',
    fontSize: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '10px' : isMobile ? '12px' : '14px',
    fontWeight: 500,
    zIndex: 3,
    position: 'relative'
  },
  footerLeftImage: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '60px' : isMobile ? '80px' : '150px',
    height: '100%',
    zIndex: 1
  },
  footerImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  footerRightImage: {
    position: 'absolute',
    right: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '60px' : isMobile ? '80px' : '125px',
    top: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '20px' : isMobile ? '30px' : '50px',
    bottom: 0,
    width: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '80px' : isMobile ? '100px' : '180px',
    height: '100%',
    zIndex: 1
  },
  footerRightImageImg: {
    width: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '60%' : isMobile ? '70%' : '80%',
    height: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '50%' : isMobile ? '60%' : '70%',
    objectFit: 'cover'
  },
  footerCornerImage: {
    position: 'absolute',
    right: '0px',
    bottom: '0px',
    zIndex: 2,
    lineHeight: 0
  },
  cornerImage: {
    width: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '80px' : isMobile ? '100px' : '180px',
    height: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '40px' : isMobile ? '50px' : '95px',
    display: 'block',
    margin: 0,
    padding: 0
  }
}));