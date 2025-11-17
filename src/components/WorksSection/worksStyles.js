import { styled } from '@mui/material/styles';
import { Box, Container, Typography, Card, CardMedia } from '@mui/material';

export const WorksContainer = styled(Box)(({ issmallmobile, ismobile }) => ({
  width: '100%',
  height:'390px',
  background: "linear-gradient(90deg, #4C74E6, #8559EA, #44CBE8)",
  paddingTop: issmallmobile ? '12px' : ismobile ? '16px' : '24px',
  paddingBottom: issmallmobile ? '12px' : ismobile ? '16px' : '24px',
  margin: 0,
  '& .slick-dots': {
    bottom: issmallmobile ? '-30px' : ismobile ? '-35px' : '-40px',
    '& li button:before': {
      fontSize: issmallmobile ? '8px' : ismobile ? '10px' : '12px',
      color: 'white',
      opacity: 0.7,
    },
    '& li.slick-active button:before': {
      color: 'white',
      opacity: 1,
    }
  }
}));

export const WorksInnerContainer = styled(Container)(({ issmallmobile, ismobile }) => ({
  paddingTop: issmallmobile ? '8px' : '10px',
  paddingBottom: issmallmobile ? '8px' : '10px'
}));

export const WorksTitle = styled(Typography)(({ issmallmobile, ismobile }) => ({
  fontWeight: 700,
  textAlign: "center",
  marginBottom: '32px',
  color: 'white',
  fontSize: issmallmobile ? '1rem' : ismobile ? '1.2rem' : '1.5rem'
}));

export const SliderContainer = styled(Box)({
  maxWidth: '1200px',
  margin: '0 auto'
});

export const SlideItem = styled(Box)({
  padding: '0 4px'
});

export const WorkCard = styled(Card)({
  borderRadius: "14px",
  overflow: 'hidden',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
  }
});

export const WorkImage = styled(CardMedia)({
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'scale(1.03)'
  }
});