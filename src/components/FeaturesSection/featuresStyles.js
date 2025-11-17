import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';

export const FeaturesContainer = styled(Box)(({ issmallmobile, ismobile }) => ({
  paddingTop: issmallmobile ? '16px' : ismobile ? '24px' : '32px',
  paddingBottom: issmallmobile ? '16px' : ismobile ? '24px' : '32px',
  position: 'relative',
  overflow: 'hidden',
  direction: 'rtl'
}));

export const FeaturesTitle = styled(Typography)(({ issmallmobile, ismobile }) => ({
  fontWeight: 700,
  textAlign: "center",
  marginBottom: issmallmobile ? '16px' : ismobile ? '24px' : '32px',
  color: "#2c3e50",
  fontSize: issmallmobile ? '1.5rem' : ismobile ? '1.75rem' : '2rem'
}));

export const FeatureGridItem = styled(Box)(({ issmallmobile }) => ({
  display: 'flex',
  justifyContent: 'center',
  marginBottom: issmallmobile ? '8px' : '0'
}));

export const FeatureBox = styled(Box)(({ issmallmobile, ismobile }) => ({
  textAlign: 'center',
  width: '100%',
  maxWidth: issmallmobile ? '150px' : ismobile ? '180px' : '220px',
  paddingTop: issmallmobile ? '12px' : ismobile ? '16px' : '20px',
  paddingBottom: issmallmobile ? '12px' : ismobile ? '16px' : '20px',
  paddingLeft: issmallmobile ? '4px' : ismobile ? '8px' : '12px',
  paddingRight: issmallmobile ? '4px' : ismobile ? '8px' : '12px',
  background: 'white',
  borderRadius: '50px',
  position: 'relative',
  overflow: 'hidden',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: issmallmobile ? '40px' : '60px',
    height: issmallmobile ? '40px' : '60px',
    borderTop: '2px solid black',
    borderRight: '2px solid black',
    borderTopRightRadius: '50px'
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: issmallmobile ? '40px' : '60px',
    height: issmallmobile ? '40px' : '60px',
    borderBottom: '2px solid black',
    borderLeft: '2px solid black',
    borderBottomLeftRadius: '50px'
  }
}));

export const FeatureImageContainer = styled(Box)(({ issmallmobile, ismobile }) => ({
  width: issmallmobile ? '40px' : ismobile ? '50px' : '60px',
  height: issmallmobile ? '40px' : ismobile ? '50px' : '60px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 8px auto',
  overflow: 'hidden',
  backgroundColor: '#f8fafc'
}));

export const FeatureImage = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'cover'
});

export const FeatureTitle = styled(Typography)(({ issmallmobile, ismobile }) => ({
  fontWeight: 700,
  color: "#2c3e50",
  marginBottom: '8px',
  lineHeight: 1.2,
  fontSize: issmallmobile ? '0.8rem' : ismobile ? '0.9rem' : '1rem'
}));

export const FeatureDescription = styled(Typography)(({ issmallmobile, ismobile }) => ({
  color: "text.secondary",
  lineHeight: 1.4,
  textAlign: 'right',
  fontSize: issmallmobile ? '0.6rem' : ismobile ? '0.7rem' : '0.8rem',
  flexGrow: 1
}));