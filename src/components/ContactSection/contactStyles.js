import { styled } from '@mui/material/styles';
import { Container, Typography, TextField, Button, Box } from '@mui/material';

export const ContactContainer = styled(Container)(({ issmallmobile, ismobile }) => ({
  paddingTop: issmallmobile ? '12px' : ismobile ? '16px' : '24px',
  paddingBottom: issmallmobile ? '12px' : ismobile ? '16px' : '24px'
}));

export const ContactTitle = styled(Typography)(({ issmallmobile, ismobile }) => ({
  fontWeight: 700,
  textAlign: "center",
  marginBottom: '32px',
  position: 'relative',
  paddingBottom: '15px',
  fontSize: issmallmobile ? '1rem' : ismobile ? '1.2rem' : '1.5rem',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    right: issmallmobile ? '10%' : ismobile ? '15%' : '25%',
    width: issmallmobile ? '80%' : ismobile ? '70%' : '50%',
    height: '2px',
    backgroundColor: '#e0e0e0',
    borderRadius: '2px'
  }
}));

export const FormFields = styled(Box)(({ issmallmobile, ismobile }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: issmallmobile ? '12px' : ismobile ? '16px' : '24px',
  height: '100%'
}));

export const StyledTextField = styled(TextField)(({ issmallmobile, ismobile }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    height: issmallmobile ? '50px' : ismobile ? '55px' : '60px',
    width: '100%',
    maxWidth: '100%'
  },
  '& .MuiInputLabel-root': {
    fontSize: issmallmobile ? '0.8rem' : ismobile ? '0.9rem' : '1rem'
  },
  width: '100%'
}));

export const MessageContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  height: '100%'
});

export const MessageField = styled(TextField)(({ issmallmobile, ismobile }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    height: issmallmobile ? '120px' : ismobile ? '150px' : '200px',
    width: '100%',
    maxWidth: '100%'
  },
  '& .MuiInputLabel-root': {
    fontSize: issmallmobile ? '0.8rem' : ismobile ? '0.9rem' : '1rem'
  },
  marginBottom: '24px',
  flexGrow: 1,
  width: '100%'
}));

export const SubmitButton = styled(Button)(({ issmallmobile, ismobile }) => ({
  background: "linear-gradient(90deg, #4C74E6, #44CBE8)",
  padding: `0 ${issmallmobile ? '16px' : ismobile ? '24px' : '40px'}`,
  borderRadius: '12px',
  fontSize: issmallmobile ? "14px" : ismobile ? "16px" : "18px",
  fontWeight: 600,
  width: '100%',
  height: issmallmobile ? '45px' : ismobile ? '50px' : '55px',
  '&:hover': {
    background: "linear-gradient(90deg, #3A62D4, #33BAD4)",
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 15px rgba(76, 116, 230, 0.4)'
  },
  transition: 'all 0.3s ease'
}));