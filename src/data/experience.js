
import medicineHome from '../assets/images/experiences/medicine-assist/home-interface.png';
import medicineDetails from '../assets/images/experiences/medicine-assist/medicine-interface.png';
import medicineReminder from '../assets/images/experiences/medicine-assist/reminder-interface.png';

import carpoolingHome from '../assets/images/experiences/carpooling/homepage.png';
import carpoolingAddRide from '../assets/images/experiences/carpooling/add-ride.png';
import carpoolingBooking from '../assets/images/experiences/carpooling/booking.png';

export const experience = [
  {
    role: 'Flutter Developer Intern',
    company: 'Cornerstone Engineering Solutions',
    period: 'June 2025 – July 2025',
    type: 'Internship',
    description:
      'Developed a Medicine Assist mobile application using Flutter and Dart, focusing on medication management, reminder functionality, and medicine information retrieval through Firebase and OpenFDA API integration.',
    responsibilities: [
      'Developed cross-platform mobile application features using Flutter and Dart.',
      'Integrated Firebase services for backend functionality and data management.',
      'Integrated the OpenFDA API to retrieve medicine information.',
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
        alt: 'Medicine Assist medicine interface',
      },
      {
        src: medicineReminder,
        alt: 'Medicine Assist reminder interface',
      },
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'VCodeWonders',
    period: 'May 2024 – June 2024',
    type: 'Internship',
    description:
      'Contributed to the development of a carpooling web application using the MERN stack, gaining practical experience in frontend development, backend architecture, REST API integration, and database management.',
    responsibilities: [
      'Developed interactive frontend interfaces using React.js.',
      'Implemented backend functionality using Node.js and Express.js.',
      'Integrated REST APIs to support application features and data exchange.',
      'Worked with MongoDB for database management and application data operations.',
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
