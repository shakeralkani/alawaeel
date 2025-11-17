import { styled } from '@mui/material/styles';
import { Box, Typography, Card, CardMedia, CardContent } from '@mui/material';

export const ServicesContainer = styled(Box)(({ issmallmobile, ismobile }) => ({
  background: "#f8fafc",
  paddingTop: issmallmobile ? '12px' : ismobile ? '16px' : '24px',
  paddingBottom: issmallmobile ? '12px' : ismobile ? '16px' : '24px',
  '& .slick-dots': {
    bottom: issmallmobile ? '-30px' : ismobile ? '-35px' : '-40px',
    '& li button:before': {
      fontSize: issmallmobile ? '8px' : ismobile ? '10px' : '12px',
      color: '#5b74ff',
      opacity: 0.5,
    },
    '& li.slick-active button:before': {
      color: '#5b74ff',
      opacity: 1,
    }
  }
}));

export const ServicesTitle = styled(Typography)(({ issmallmobile, ismobile }) => ({
  fontWeight: 700,
  textAlign: "center",
  marginBottom: '32px',
  fontSize: issmallmobile ? '1.1rem' : ismobile ? '1.25rem' : '1.5rem'
}));

export const SliderContainer = styled(Box)({
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 16px'
});

export const SlideItem = styled(Box)({
  padding: '0 4px',
  height: '100%'
});

export const ServiceCard = styled(Card)({
  borderRadius: "16px",
  overflow: 'hidden',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  border: '1px solid #e1e5e9',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 25px rgba(0,0,0,0.15)'
  }
});

export const ServiceImage = styled(CardMedia)({
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'scale(1.05)'
  }
});

export const ServiceContent = styled(CardContent)(({ issmallmobile, ismobile }) => ({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'center',
  padding: issmallmobile ? '16px' : '24px'
}));

export const ServiceTitle = styled(Typography)(({ issmallmobile, ismobile }) => ({
  fontWeight: 700,
  color: "#5684b3ff",
  marginBottom: '16px',
  fontSize: issmallmobile ? '0.9rem' : ismobile ? '1rem' : '1.2rem'
}));

export const ServiceDescription = styled(Typography)(({ issmallmobile, ismobile }) => ({
  color: "text.secondary",
  lineHeight: 1.6,
  fontSize: issmallmobile ? '0.7rem' : ismobile ? '0.8rem' : '0.9rem'
}));