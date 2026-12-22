import roava from '../images/work/roava.webp';
import summercrestWeb from '../images/work/summercrest-web.webp';
import summercrestApp from '../images/work/summercrest-app.webp';
import lumina from '../images/work/lumina.webp';
import iwanna from '../images/work/iwanna.webp';
import minder from '../images/work/minder.webp';

// Newest first. The page shows whatever is in this list, so adding a project
// here is all it takes. Leave out `live` when there is no public link.
const projects = [
  {
    title: 'Roava',
    year: '2026',
    image: roava,
    alt: 'Roava club search screen on a phone, over a mountain bike photo',
    text: 'A mobile fitness community. Find local clubs, record GPS routes and share activities with friends.',
    stack: 'React Native, Expo, TypeScript, Supabase',
    code: 'https://github.com/LandoBM/sturdy-waddle',
  },
  {
    title: 'Summer Crest Academy',
    year: '2026',
    image: summercrestWeb,
    alt: 'Summer Crest parent login page',
    text: 'An 18-page school platform with a parent portal, tuition ledger and admin dashboard, serving 15 families.',
    stack: 'React, Supabase, PostgreSQL',
    code: 'https://github.com/LandoBM/fluffy-goggles',
    live: 'https://summercrestacademy.com',
  },
  {
    title: 'Lumina Electric',
    year: '2026',
    image: lumina,
    alt: 'Lumina Electric home page',
    text: 'A site for an electrical company that checks the service area before a customer asks for a quote.',
    stack: 'React, Tailwind CSS',
    code: 'https://github.com/LandoBM/lumina',
  },
  {
    title: 'Summer Crest mobile',
    year: '2025',
    image: summercrestApp,
    alt: 'Summer Crest mobile app welcome screen with Leo the Lion',
    text: 'A prototype companion app where parents reach school dates, tuition and conference booking.',
    stack: 'React Native, Expo, TypeScript',
    code: 'https://github.com/LandoBM/redesigned-octo-parakeet',
  },
  {
    title: 'iWanna',
    year: '2023',
    image: iwanna,
    alt: 'iWanna marketplace listing page',
    text: 'A marketplace where people list items for sale and message the seller. Built with a team.',
    stack: 'Node.js, Express, MySQL, Sequelize',
    code: 'https://github.com/LandoBM/iWanna',
  },
  {
    title: 'Minder',
    year: '2022',
    image: minder,
    alt: 'Minder home page reading Movie. Dating. Made. Easy.',
    text: 'Movie night, decided. Pick a genre, look through suggestions and save the ones you like. Built with a team.',
    stack: 'JavaScript, Bootstrap, TMDB API',
    code: 'https://github.com/LandoBM/Minder-DatingwithMovies',
    live: 'https://landobm.github.io/Minder-DatingwithMovies/',
  },
];

export default projects;
