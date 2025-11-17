import React from 'react';
import { Container, Typography } from '@mui/material';
import { useStyles } from './aboutStyles';

const AboutSection = ({ aboutRef, isSmallMobile, isMobile }) => {
  const classes = useStyles({ isSmallMobile, isMobile });

  return (
    <Container 
      ref={aboutRef} 
      className={classes.aboutContainer}
    >
        <br></br>
        <br></br>
      <Typography 
        variant={isSmallMobile ? "h6" : isMobile ? "h5" : "h5"} 
        className={classes.aboutTitle}
      >
        من نحن
      </Typography>
      <Typography 
        variant={isSmallMobile ? "body2" : "body1"} 
        className={classes.aboutText}
      >
        مرحبًا بكم في الأوائل، حيث ندمج الإبداع مع التقنية لتقديم أفضل خدمات الطباعة والنشر. تأسست شركتنا بهدف تلبية احتياجات عملائنا في عالم الطباعة المتنوع، ونفخر بتقديم مجموعة شاملة من الحلول التي تشمل الطباعة الرقمية، والطباعة offset، وتصميم المواد الدعائية، والنشر الإلكتروني.
        <br /><br />
        نحن نؤمن بأن كل مشروع هو فرصة لإظهار التفرد والإبداع. لذا، نعمل بجد على تقديم خدمات مخصصة تلبي احتياجاتكم الخاصة، مع التركيز على الجودة والسرعة والتكلفة المناسبة. فريقنا من المحترفين المبدعين والمتخصصين في مجال الطباعة يضمن لكم تجربة سلسة ونتائج تفوق توقعاتكم.
        <br /><br />
        سواء كنتم تبحثون عن طباعة كتالوجات، بروشورات، بطاقات عمل، أو أي مواد دعائية أخرى، نحن هنا لنساعدكم في تحويل أفكاركم إلى واقع ملموس. انضموا إلينا في رحلة الإبداع والتميّز، ودعونا نكون شريككم الموثوق في كل ما يتعلق بالطباعة والنشر.
      </Typography>
    </Container>
  );
};

export default AboutSection;