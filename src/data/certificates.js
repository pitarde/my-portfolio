import certiport from '../assets/certificates/certiport.webp';
import coursera from '../assets/certificates/coursera.webp';
import powerbi from '../assets/certificates/powerbi.webp';
import redhat from '../assets/certificates/redhat.webp';

export const certificates = [
  {
    id: 'certiport',
    title: 'IT Specialist: Data Analytics',
    issuer: 'Certiport',
    date: 'May 2026',
    image: certiport,
  },
  {
    id: 'coursera',
    title: 'Introduction to Data Analysis using Microsoft Excel',
    issuer: 'Coursera project',
    date: 'February 2026',
    image: coursera,
    verify: { label: 'Verify on Coursera', url: 'https://coursera.org/verify/EQA97ZZ48669' },
  },
  {
    id: 'powerbi',
    title: 'Microsoft Power BI: Business Analytics',
    issuer: 'Training course, Batangas State University',
    date: 'December 2025',
    image: powerbi,
  },
  {
    id: 'redhat',
    title: 'Red Hat System Administration\u00a0I',
    issuer: '40-hour course, certificate of attendance',
    date: 'December 2025',
    image: redhat,
    verify: {
      label: 'Verify on Credly',
      url: 'https://www.credly.com/badges/9a46ec59-2518-4c8a-8995-f309590d826d',
    },
  },
];
