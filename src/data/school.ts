export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Academics & Skills', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Extracurriculars', href: '/extracurriculars' },
  { label: 'Staff', href: '/staff' },
  { label: 'Campus', href: '/campus' },
];

export const SCHOOL_CONTACT = {
  name: 'New Cairo STEM School',
  shortName: 'NCSS',
  address: 'Block number 22 South Academy, New Cairo City',
  mapLink:
    'https://www.google.com/maps/place/%D9%85%D8%AF%D8%B1%D8%B3%D8%A9+%D8%A7%D9%84%D9%85%D8%AA%D9%81%D9%88%D9%82%D9%8A%D9%86+%D9%81%D9%8A+%D8%A7%D9%84%D8%B9%D9%84%D9%88%D9%85+%D9%88%D8%A7%D9%84%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7%E2%80%AD/@30.0290372,31.4266749,17z/data=!3m1!4b1!4m6!3m5!1s0x14583d04f490b673:0xf0d4baef2536850b!8m2!3d30.0290372!4d31.4266749!16s%2Fg%2F11s7y_sqv6?entry=tts&g_ep=EgoyMDI1MDcxMy4wIPu8ASoASAFQAw%3D%3D&skid=bd41539d-509f-4e99-953e-8ed531167d8a',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.272568735616!2d31.426674899999995!3d30.0290372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583d04f490b673%3A0xf0d4baef2536850b!2z2YXYr9ix2LPYqSDYp9mE2YXYqtmB2YjZgtmK2YYg2YHZiiDYp9mE2LnZhNmI2YUg2YjYp9mE2KrZg9mG2YjZhNmI2KzZitin!5e0!3m2!1sar!2seg!4v1758292423159!5m2!1sar!2seg',
  phone: '+20 11 24530393',
  phoneHref: 'tel:+201124530393',
  email: 'newcairosch@stemnewcairo.moe.edu.eg',
  emailHref: 'mailto:newcairosch@stemnewcairo.moe.edu.eg',
  facebook: 'https://www.facebook.com/p/New-Cairo-STEM-School-61566966401314/',
};

export const WEBSITE_FOUNDERS = [
  { name: 'Ahmed Ragab', image: '/images/Ahmed ragab.png', url: 'https://linktr.ee/ahmedragabshaltout' },
  {
    name: 'Yousef Abdelsattar',
    image: '/images/Yousef Abdelsattar.jpg',
    url: 'https://linktr.ee/Jo_m_sattar?fbclid=PAZXh0bgNhZW0CMTEAAafTkqhv5Qt2MrPXwBYgtmfg-qJzHzKPU45tAddpYCB7uxq0O16O5WWsb_Divg_aem_BuLm0zTahuew0t211Yr90Q',
  },
  { name: 'Youseff Samir', image: '/images/yousef samir.jpg', url: 'https://wa.me/+201061832010' },
  { name: 'Mohamed Wael', image: '/images/mohamed wael.png', url: 'http://www.linkedin.com/in/mohamed-wael-162166369' },
  { name: 'Yassen Gaber', image: '/images/yassen mohamed.jpg', url: 'https://linktr.ee/YassenMohamed86' },
  { name: 'Nazan Amr', image: '/images/Nazan.png', url: '' },
];

export const SPECIAL_THANKS = [
  { name: 'Ezz-Eldin Samy', role: 'Graphic Designer', url: 'https://linktr.ee/Ezzeldin_Samy0' },
  { name: 'Mina Said', role: 'Content Writing', url: '' },
  { name: 'Kareem Elmasry', role: 'Content Writing', url: 'https://www.facebook.com/share/17HvWn3hwm/' },
  { name: 'Peter Bekhit', role: 'School Photographs', url: 'https://linktr.ee/PetercallSaul' },
];
