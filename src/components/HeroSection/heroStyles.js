import { styled } from '@mui/material/styles';
import { Box, Container, Typography, Button } from '@mui/material';

export const HeroContainer = styled(Box)(({ ismobile }) => ({
  backgroundImage: 'url(/Images/coverheader.jpg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  textAlign: "center",
  minHeight: ismobile ? '350px' : '430px',
  position: 'relative',
  overflow: 'visible'
}));

export const TopRightImage = styled(Box)(({ issmallmobile, ismobile }) => ({
  position: 'absolute',
  top: issmallmobile ? '-5px' : ismobile ? '-10px' : '-15px',
  right: issmallmobile ? '-5px' : ismobile ? '-10px' : '-15px',
  width: issmallmobile ? '80px' : ismobile ? '100px' : '130px',
  height: issmallmobile ? '80px' : ismobile ? '100px' : '130px',
  zIndex: 2
}));

export const ColorImage = styled(Box)(({ issmallmobile, ismobile, istablet }) => ({
  position: 'absolute',
  top: issmallmobile ? '60px' : ismobile ? '80px' : '100px',
  right: '0px',
  width: issmallmobile ? '200px' : ismobile ? '300px' : (istablet ? '450px' : '600px'),
  height: issmallmobile ? '100px' : ismobile ? '150px' : (istablet ? '225px' : '300px'),
  zIndex: 2
}));

export const LeftImage = styled(Box)(({ issmallmobile, ismobile, istablet }) => ({
  position: 'absolute',
  left: '0px',
  top: issmallmobile ? '-50px' : ismobile ? '-70px' : '-100px',
  width: issmallmobile ? '180px' : ismobile ? '250px' : (istablet ? '350px' : '450px'),
  height: issmallmobile ? '500px' : ismobile ? '600px' : (istablet ? '800px' : '900px'),
  zIndex: 2,
  overflow: 'visible'
}));

export const HeroContent = styled(Container)(({ issmallmobile, ismobile }) => ({
  paddingTop: issmallmobile ? '24px' : ismobile ? '32px' : '56px',
  paddingBottom: issmallmobile ? '24px' : ismobile ? '32px' : '56px',
  position: 'relative',
  zIndex: 3
}));

export const HeroTitle = styled(Typography)(({ issmallmobile, ismobile }) => ({
  fontWeight: 700,
  marginBottom: '8px',
  color: "black",
  textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
  fontSize: issmallmobile ? '1.1rem' : ismobile ? '1.4rem' : '2rem'
}));

export const HeroButton = styled(Button)(({ issmallmobile, ismobile }) => ({
  width: issmallmobile ? "140px" : ismobile ? "160px" : "200px",
  height: issmallmobile ? "40px" : ismobile ? "45px" : "50px",
  borderRadius: "20px",
  background: "linear-gradient(90deg, #4C74E6, #8559EA, #44CBE8)",
  fontSize: issmallmobile ? "14px" : ismobile ? "16px" : "18px",
  fontWeight: 600,
  color: "white",
  marginTop: '16px',
  '&:hover': {
    background: "linear-gradient(90deg, #3A62D4, #7448D8, #33BAD4)",
    boxShadow: "0 4px 12px rgba(76, 116, 230, 0.4)",
  }
}));