import { makeStyles } from '@mui/styles';

export const useStyles = makeStyles((theme) => ({
  navbarContainer: {
    paddingTop: ({ isMobile }) => isMobile ? 16 : 24,
    position: 'relative',
    zIndex: 10
  },
  navbar: {
    display: 'flex',
    justifyContent: 'center',
    gap: ({ isSmallMobile, isMobile }) => isSmallMobile ? 8 : isMobile ? 16 : 32,
    flexWrap: 'wrap',
    borderRadius: '25px',
    padding: ({ isSmallMobile, isMobile }) => 
      `${isSmallMobile ? 4 : isMobile ? 8 : 12}px ${isSmallMobile ? 8 : isMobile ? 16 : 32}px`,
    margin: '0 auto',
    maxWidth: 'fit-content',
  },
  navButton: {
    color: 'black !important',
    fontWeight: '600 !important',
    fontSize: ({ isSmallMobile, isMobile }) => 
      isSmallMobile ? '12px' : isMobile ? '14px' : '16px',
    textDecoration: 'none !important',
    position: 'relative',
    minWidth: 'auto !important',
    padding: ({ isSmallMobile, isMobile }) => 
      `0 ${isSmallMobile ? 4 : isMobile ? 8 : 16}px !important`,
    backgroundColor: 'transparent !important',
    '&:hover': {
      color: '#19191aff !important',
      backgroundColor: 'transparent !important',
      '&::after': {
        width: '100%',
        background: '#111111ff'
      }
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: '-5px',
      right: '0',
      width: '0%',
      height: '2px',
      background: 'black',
      transition: 'width 0.3s ease',
    }
  }
}));