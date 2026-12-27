import kinetix from '../assets/logos/kinetix.webp';
import dinas from '../assets/logos/dinas.webp';
import quickie from '../assets/logos/quickie.webp';

// To add a project: copy one block, change the text, and put its logo in src/assets/logos.
export const projects = [
  {
    id: 'kinetixfsl',
    name: 'KinetixFSL',
    logo: kinetix,
    kind: 'Capstone, team of four, 2026',
    summary:
      'A free Android app that teaches Filipino Sign Language. Copy a sign in front of the camera and it tells you what to fix, even offline.',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase', 'TensorFlow Lite', 'MediaPipe', 'React'],
    links: [{ label: 'Visit website', url: 'https://kinetixfsl.app/' }],
    story: {
      problem: 'A video can show you a sign, but it can’t tell you whether your own hands got it right.',
      work: 'I was one of two programmers. I trained small sign recognition models from video clips and made them run on the phone, so camera practice needs no internet. I also worked on the quiz and the app releases.',
      result: 'A free app for Android 10 or newer, with 59 signs in seven modules, in English and Filipino.',
    },
  },
  {
    id: 'dinas-garments',
    name: 'Dina’s Garments',
    logo: dinas,
    kind: 'Family business, built on my own, 2026',
    summary:
      'An Android app and web portal for a garment business. Workers record the pieces they finish and ask to be paid, in place of a paper logbook.',
    stack: ['Flutter', 'Dart', 'React', 'Supabase', 'PostgreSQL'],
    links: [
      { label: 'Visit website', url: 'https://pitarde.github.io/dinas-garments/' },
      { label: 'View code', url: 'https://github.com/pitarde/D-Garments-System-Application' },
    ],
    story: {
      problem:
        'Work and pay were kept only in a paper logbook. Counting by hand led to mistakes, and workers couldn’t check their own earnings.',
      work: 'I designed and built the app, the admin portal and the database. Workers can record offline and it syncs later. Every price comes from one list, so pay is always worked out the same way.',
      result:
        'The app and portal went online in December 2026, with more than 200 automatic tests behind the app.',
    },
  },
  {
    id: 'quickie',
    name: 'Quickie',
    logo: quickie,
    kind: 'Class project, team of two, 2026',
    summary: 'A website for ordering ahead from campus food stalls and claiming the food with a QR code.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    links: [{ label: 'View code', url: 'https://github.com/pitarde/Website-CRUD-Final-Project' }],
    story: {
      problem: 'Students and staff had to order, pay for and claim their food at the stall.',
      work: 'I built every page for three kinds of users: buyers, stall owners and the administrator. We worked one module at a time, with my teammate on the back end.',
      result:
        'Nine modules, from sign-up to sales analytics. Orders are claimed with a QR code, and online payment is simulated.',
    },
  },
];
