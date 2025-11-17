export const navItems = [
  { name: 'الرئيسية', ref: 'homeRef' },
  { name: 'من نحن', ref: 'aboutRef' },
  { name: 'خدماتنا', ref: 'servicesRef' },
  { name: 'أعمالنا', ref: 'worksRef' },
  { name: 'تواصل معنا', ref: 'contactRef' }
];

export const services = [
  {
    image: "/Images/ser1.png",
    title: "الطباعة الرقمية",
    description: "نقدم خدمات طباعة رقمية عالية الجودة بدقة فائقة وسرعة في التنفيذ"
  },
  {
    image: "/Images/ser2.png",
    title: "الطباعة الأوفست",
    description: "طباعة أوفست احترافية للمشاريع الكبيرة بجودة لا تضاهى"
  },
  {
    image: "/Images/ser3.png",
    title: "الطباعة على الأقمشة",
    description: "طباعة مبتكرة على مختلف أنواع الأقمشة والمواد النسيجية"
  }
];

export const works = [
  "/Images/work1.jpg",
  "/Images/work2.png",
  "/Images/work3.jpg",
  "/Images/work1.jpg",
];

export const features = [
  {
    image: "/Images/one.png",
    title: "تقديم أسعار تنافسية",
    description: "مع الحفاظ على جودة الخدمة معًا نجعلها خيارًا بديلاً عصريًا"
  },
  {
    image: "/Images/two.png",
    title: "خدمات تصميم مشحونة",
    description: "تتبع احتياجات العصر الفريدة معًا نسعى خلق هويات بصرية متميزة"
  },
  {
    image: "/Images/three.png",
    title: "تقديم مجموعة واسعة",
    description: "من الخدمات مثل الطباعة على الأنواع، الطباعة ثنائية الأبعاد، تصميم الجرافيك"
  },
  {
    image: "/Images/four.png",
    title: "استخدام أحدث التقنيات",
    description: "مثل الطباعة الرقمية وال offset معًا لضمان جودة عالية وسرعة في الإنتاج"
  }
];

export const servicesSettings = {
  dots: true,
  infinite: true,
  speed: 800,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3500,
  pauseOnHover: true,
  arrows: false,
  cssEase: "ease-in-out",
  responsive: [
    { 
      breakpoint: 960, 
      settings: { 
        slidesToShow: 2,
        slidesToScroll: 1,
        dots: true
      } 
    },
    { 
      breakpoint: 600, 
      settings: { 
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true
      } 
    },
  ],
};

export const worksSettings = {
  dots: true,
  infinite: true,
  speed: 800,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  pauseOnHover: true,
  arrows: false,
  cssEase: "ease-in-out",
  rtl: true, 
  responsive: [
    { 
      breakpoint: 960, 
      settings: { 
        slidesToShow: 2,
        slidesToScroll: 1, 
        dots: true
      } 
    },
    { 
      breakpoint: 600, 
      settings: { 
        slidesToShow: 1,
        slidesToScroll: 1, 
        dots: true
      } 
    },
  ],
};