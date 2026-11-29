export interface StaffMember {
  id: string;
  name: string;
  title: string;
  subject: string;
  info: string;
  imageUrl: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  image: string;
}

export const SCHOOL_LEADERSHIP: LeadershipMember[] = [
  {
    name: 'Dr. Marwa Elmoursy',
    role: 'School Principal',
    image: '/images/Dr.marwa.png',
  },
  {
    name: 'Dr. Akef Eltahawy',
    role: 'School Deputy',
    image: '/images/IMG_20250918_130414.jpg',
  },
];

export const STAFF_FALLBACK: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Dalia Ali El-Bashary',
    title: 'Home Economics teacher',
    subject: 'Activities',
    info: 'Home Economics teacher at STEM New Cairo',
    imageUrl: 'https://lh3.googleusercontent.com/d/1jbe37uaI8Bng9x4PlAGpMGWEdHyyRkhH',
  },
  {
    id: 'staff-2',
    name: 'Nevien ramdan abd Allah',
    title: 'Librarian',
    subject: 'Activities',
    info: 'Nevien ramdan abd allah, librarian at STEM New Cairo School. Managing, organizing and providing access to books.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1kdz3N7JFNYuuLhGhwmZNbazZB5fpcWUN',
  },
  {
    id: 'staff-3',
    name: 'Walid khalil',
    title: 'Art Teacher',
    subject: 'Activities',
    info: 'معلم خبير تربية فنية. عضو عامل بنقابة الفنانين التشكيليين.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1mH0AnIlQfowaGGwV7c8tFIoPhftBJTXy',
  },
  {
    id: 'staff-4',
    name: 'Hany Sayed Fouad',
    title: 'P.E Teacher',
    subject: 'Activities',
    info: 'معلم اول تربية رياضية',
    imageUrl: 'https://lh3.googleusercontent.com/d/1KRy9b09ZFP2yK5Y9Hi6qNK4boTkO7yA_',
  },
  {
    id: 'staff-5',
    name: 'D. Naglaa Muhammad Ibrahim',
    title: 'Physical Education Teacher',
    subject: 'Activities',
    info: 'Training Unit Officer. Master in Physical Education Curricula and Teaching Methods. PhD athletes, health sciences. Human development trainer.',
    imageUrl: 'https://lh3.googleusercontent.com/d/18yOHya7FIzKsMOFl3DthcagOkPy0HL0o',
  },
  {
    id: 'staff-6',
    name: 'Mohamed Aly',
    title: 'Music Teacher',
    subject: 'Activities',
    info: 'Music education teacher',
    imageUrl: 'https://lh3.googleusercontent.com/d/1F-pAnxJRX8CdPFN-Vp08Ciny_wNCoSB9',
  },
  {
    id: 'staff-7',
    name: 'Salwa Abdalla Mohamed',
    title: 'Psychologist',
    subject: 'Advisors',
    info: 'باحثة دكتوراه بجامعة القاهرة (صحة نفسية و ارشاد نفسى و أسرى) حاصلة على ماجيستير صحة نفسية',
    imageUrl: 'https://lh3.googleusercontent.com/d/1YV8TGlgNtKzrWbE7uPw1nh04OXbv0knt',
  },
  {
    id: 'staff-8',
    name: 'Dr. Hany saber ahmed',
    title: 'Social worker',
    subject: 'Advisors',
    info: 'بكالوريوس خدمة اجتماعية وحاصل على ماجستير فى الصحة النفسية ودكتوراه الفلسفة فى التربية',
    imageUrl: 'https://lh3.googleusercontent.com/d/1h0-hmrjIXJEsHfvYBiQcTmYloZJwohtJ',
  },
  {
    id: 'staff-9',
    name: 'تهانى عبد العظيم',
    title: 'اخصائي اجتماعى',
    subject: 'Advisors',
    info: 'اخصائية اجتماعية عاشقة لمهنتها',
    imageUrl: 'https://lh3.googleusercontent.com/d/11J92R2PsWOrp2kUd1UE7Y8dGCz4CxKrv',
  },
  {
    id: 'staff-10',
    name: 'خالد عبد الحكيم غنيمي حسن',
    title: 'كبير معلمين لغة عربية',
    subject: 'Arabic',
    info: 'كبير معلمين لغة عربية',
    imageUrl: 'https://lh3.googleusercontent.com/d/1MO5uxyOfIUsjlqWJRpz2eWaYpT9yyJHl',
  },
  {
    id: 'staff-11',
    name: 'عادل هنداوي شعبان',
    title: 'كبير معلمين لغة عربية',
    subject: 'Arabic',
    info: 'حاصل على ليسانس آداب ودكتوراه في الأدب العربي. عملت بمدارس المتفوقين في العلوم والتكنولوجيا عام ٢٠١٩ وقبلها اشتغلت في جامعة خاصة لمدة عشر سنوات.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1udAlqCL4b2EoPO6-cnx50EmCcyAQQW7t',
  },
  {
    id: 'staff-12',
    name: 'Asmaa Abdel Maksoud Ebrahim',
    title: 'Arabic Teacher',
    subject: 'Arabic',
    info: 'حصلتُ على ليسانس الآداب والتربية، ثم الدبلوم المهنية والدبلوم الخاصة، وتوَّجت مسيرتي العلمية بدرجتي الماجستير والدكتوراه في علم النفس التربوي.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1IMRasyJWJDys13H48cl2-GhoE6AaAYVT',
  },
  {
    id: 'staff-13',
    name: 'محمد عرفة',
    title: 'Dr. Arafa',
    subject: 'Arabic',
    info: 'أحسن إلى الناس تستعبد قلوبهما *** فلطالما استعبد الإنسان إحسان',
    imageUrl: 'https://lh3.googleusercontent.com/d/1TX3tj7M-og5_onf1MJ4eDA28hPkH3Hrn',
  },
  {
    id: 'staff-14',
    name: 'Alaa kamel',
    title: 'Teacher',
    subject: 'Biology',
    info: '1- BS 2-GDE. 3-CLIL (MOE) 4-CLIL (AUC) 5-Scholarship to Scotland. 6-Bio teacher. 7-STEM Principal. 8-Ex.Dep.Maadi Admin.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1ITLolH1QmzD64RQ6uFg329rdvq-nIp6Y',
  },
  {
    id: 'staff-15',
    name: 'Rahma Mohamed Ahmed',
    title: 'Biology Teacher',
    subject: 'Biology',
    info: 'Bachelor Biology STEM',
    imageUrl: 'https://lh3.googleusercontent.com/d/1aYFM58CHrDj65ANgqEUlMKXo88VNQTiV',
  },
  {
    id: 'staff-16',
    name: 'Hanan Mahdy',
    title: 'Capstone Manager',
    subject: 'Chemistry',
    info: 'Over the past decade, I have served as a Chemistry Teacher and Capstone Leader at several Egyptian STEM schools, including Maadi, October, and Obour.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1t1mD4oWiO93-yIGLYjJkkzfAqHf1i7Dw',
  },
  {
    id: 'staff-17',
    name: 'Reda Khalil Sayed',
    title: 'Teacher',
    subject: 'Deutsch',
    info: 'Senior Deutsch Language Teacher - Bachelor of Arts and Education 1998 - Started working at STEM Beni Suef 2021 to 2024 - Studying DLL at Goethe-Institute.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1FImNKSf5gJ51tQxY0NMWuuog6eYC2oWB',
  },
  {
    id: 'staff-18',
    name: 'Nagwa Mohamed Ahmed Abdalkader',
    title: 'Teacher',
    subject: 'Earth Science',
    info: 'Capstone teacher Earth Science Supervisor',
    imageUrl: 'https://lh3.googleusercontent.com/d/1NqgahKInK4HgTwkPeGlidBoGdhbJTs7x',
  },
  {
    id: 'staff-19',
    name: 'Mohamed Abdellah Abdelwahab',
    title: 'Senior Teacher of English',
    subject: 'English',
    info: 'I have been teaching English for 29 years, and I love it deeply. At one point, some students nicknamed me "The Godfather."',
    imageUrl: 'https://lh3.googleusercontent.com/d/1eSNrIaPMkVUtcYEpysPN2fQR94kIHkeB',
  },
  {
    id: 'staff-20',
    name: 'Wessam Gamal',
    title: 'Senior teacher of English',
    subject: 'English',
    info: 'I have been teaching English for 19 years. I always find myself in the class among my dear students. English is just my passion.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1w6qlhTl3aLY_9yVBcd0-D6nPdwem2yLX',
  },
  {
    id: 'staff-21',
    name: 'Alaa GAMAL Alguerzawy',
    title: 'Prof de français',
    subject: 'French',
    info: 'Prof de français. Faculté de pédagogie. Des études supérieures à la didactique de la langue française. Formateur pour les enseignants.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1ohPtVjE05OfnF2i9c4Mz-FCZ9NYp7b8v',
  },
  {
    id: 'staff-22',
    name: 'Tarek Mahmoud Mostafa AbdelLatif',
    title: 'كبير أخصائيي تكنولوجيا ومسئول IT والشبكات',
    subject: 'Information Technology',
    info: 'أعمل بمدارس المتفوقين في العلوم والتكنولوجيا منذ حوالي ٦ سنوات',
    imageUrl: 'https://lh3.googleusercontent.com/d/1sKlCCSVjp4RlT6sR2lbXG9kek83fRxVT',
  },
  {
    id: 'staff-23',
    name: 'السيد عبدالرحمن مصطفى',
    title: 'مسئول الفاب لاب',
    subject: 'Lab Supervisors',
    info: 'كبير معلمين قسم التحكم',
    imageUrl: 'https://lh3.googleusercontent.com/d/11CPbuazUeYuxCA3P_Wu0cnHlTbib5b4j',
  },
  {
    id: 'staff-24',
    name: 'Ahmed Eid Mohamed esmaeil',
    title: 'Math teacher',
    subject: 'Maths and Mechanics',
    info: 'Math and Mechanics Expert Teacher and supervisor',
    imageUrl: 'https://lh3.googleusercontent.com/d/1YBvq3O4b8IY-7XhM9uCdGZg_IpLIxwHy',
  },
  {
    id: 'staff-25',
    name: 'هاني قديس سند بيباوي',
    title: 'معلم رياضيات',
    subject: 'Maths and Mechanics',
    info: 'معلم اول ا رياضيات',
    imageUrl: 'https://lh3.googleusercontent.com/d/1G-RyezXFPJ-4bHoAPjcPzn5EwGg6zYZf',
  },
  {
    id: 'staff-26',
    name: 'Marwa Mohamed Rabie',
    title: 'Saqr qoresh, New Maadi',
    subject: 'Physics',
    info: 'Graduated from the Faculty of Education, Beni Suef University, Physics Department, and a STEM diploma from Helwan University.',
    imageUrl: 'https://lh3.googleusercontent.com/d/1wDY1bGiIcKQwBzycpXcfFkOEFN_t11Gd',
  },
  {
    id: 'staff-27',
    name: 'nermin moustafa',
    title: 'nermin moustafa',
    subject: 'Social Studies',
    info: 'كبير معلمين',
    imageUrl: 'https://lh3.googleusercontent.com/d/1JyNSWoLfKOKMKabok8e6v8-XB9sqo5rM',
  },
];
