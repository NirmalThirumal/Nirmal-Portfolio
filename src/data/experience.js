
import medicineHome from '../assets/images/experiences/medicine-assist/home-interface.png';
import medicineDetails from '../assets/images/experiences/medicine-assist/medicine-interface.png';
import medicineReminder from '../assets/images/experiences/medicine-assist/reminder-interface.png';

import carpoolingHome from '../assets/images/experiences/carpooling/homepage.png';
import carpoolingAddRide from '../assets/images/experiences/carpooling/add-ride.png';
import carpoolingBooking from '../assets/images/experiences/carpooling/booking.png';

export const experience = [
  {
    role: 'Flutter Application Development Intern',
    company: 'Cornerstone Engineering Solutions',
    period: 'June 2025 – July 2025',
    type: 'Internship',

    experienceSummary:
      'Gained hands-on experience in cross-platform mobile application development using Flutter and Dart. Developed proficiency in mobile UI development, Firebase integration, and external API connectivity. Strengthened understanding of backend integration, asynchronous operations, and application development workflows while improving practical problem-solving skills.',

    projectContributions: [
      'Developed cross-platform mobile application interfaces using Flutter and Dart.',
      'Integrated Firebase services for backend functionality and data management.',
      'Connected the OpenFDA API to retrieve medicine information.',
      'Implemented medication scheduling, automated reminders, and intake tracking.',
    ],

    technologies: [
      'Flutter',
      'Dart',
      'Firebase',
      'OpenFDA API',
      'REST APIs',
    ],

    githubUrl: 'https://github.com/NirmalThirumal/Medicine-Reminder',
    galleryType: 'mobile',

    screenshots: [
      {
        src: medicineHome,
        alt: 'Medicine Assist home interface',
      },
      {
        src: medicineDetails,
        alt: 'Medicine Assist medicine details interface',
      },
      {
        src: medicineReminder,
        alt: 'Medicine Assist reminder interface',
      },
    ],
  },

  {
    role: 'Full Stack Development Intern',
    company: 'VCodeWonders',
    period: 'May 2024 – June 2024',
    type: 'Internship',

    experienceSummary:
      'Acquired practical experience in full-stack web development using the MERN stack (MongoDB, Express.js, React.js, and Node.js). Strengthened understanding of frontend development, backend architecture, REST API integration, database management, and application development workflows. Improved problem-solving skills and gained hands-on experience in integrating frontend and backend components to build functional web applications.',

    projectContributions: [
      'Developed interactive frontend interfaces using React.js.',
      'Implemented server-side functionality using Node.js and Express.js.',
      'Integrated REST APIs to support application features and data exchange.',
      'Managed application data and database operations using MongoDB.',
      'Contributed to core carpooling features, including ride management and booking workflows.',
    ],

    technologies: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'REST APIs',
    ],

    githubUrl: 'https://github.com/NirmalThirumal/Carpooling-Web-Application',
    galleryType: 'desktop',

    screenshots: [
      {
        src: carpoolingHome,
        alt: 'Carpooling application homepage',
      },
      {
        src: carpoolingAddRide,
        alt: 'Carpooling application add ride interface',
      },
      {
        src: carpoolingBooking,
        alt: 'Carpooling application booking interface',
      },
    ],
  },
];
