import React from 'react';
import { Grid } from '@mui/material';
import {
  ContactContainer,
  ContactTitle,
  FormFields,
  StyledTextField,
  MessageContainer,
  MessageField,
  SubmitButton
} from './contactStyles';

const ContactSection = ({ contactRef, isSmallMobile, isMobile }) => {
  return (
    <ContactContainer 
      ref={contactRef}
      issmallmobile={isSmallMobile}
      ismobile={isMobile}
    >
      <ContactTitle 
        issmallmobile={isSmallMobile}
        ismobile={isMobile}
      >
        تواصل معنا
      </ContactTitle>

      <Grid container spacing={isSmallMobile ? 1 : isMobile ? 2 : 4} justifyContent="center" alignItems="stretch">
        <Grid item xs={12} md={5}>
          <FormFields
            issmallmobile={isSmallMobile}
            ismobile={isMobile}
          >
            <StyledTextField 
              label="الاسم" 
              fullWidth 
              variant="outlined"
              size={isSmallMobile ? "small" : isMobile ? "small" : "medium"}
              issmallmobile={isSmallMobile}
              ismobile={isMobile}
            />
            <StyledTextField 
              label="البريد الإلكتروني" 
              fullWidth 
              variant="outlined"
              size={isSmallMobile ? "small" : isMobile ? "small" : "medium"}
              issmallmobile={isSmallMobile}
              ismobile={isMobile}
            />
            <StyledTextField 
              label="كلمة السر" 
              fullWidth 
              variant="outlined"
              type="password"
              size={isSmallMobile ? "small" : isMobile ? "small" : "medium"}
              issmallmobile={isSmallMobile}
              ismobile={isMobile}
            />
          </FormFields>
        </Grid>

        <Grid item xs={12} md={7}>
          <MessageContainer>
            <MessageField 
              label="رسالتك" 
              fullWidth 
              multiline 
              rows={isSmallMobile ? 4 : isMobile ? 6 : 8}
              variant="outlined"
              issmallmobile={isSmallMobile}
              ismobile={isMobile}
            />
            <SubmitButton 
              variant="contained" 
              issmallmobile={isSmallMobile}
              ismobile={isMobile}
            >
              ارسال
            </SubmitButton>
          </MessageContainer>
        </Grid>
      </Grid>
    </ContactContainer>
  );
};

export default ContactSection;