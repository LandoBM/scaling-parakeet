import React, { useEffect } from 'react';
import { EMAIL, GITHUB, LINKEDIN } from '../data/links';

const experience = [
  {
    when: '2025 to now',
    where: 'MUX Web Studio',
    role: 'Founder and Lead Developer',
    text: 'Build responsive websites and applications for small businesses, schools and emerging brands.',
    items: [
      ['Summer Crest Academy', 'An 18-page platform with a parent portal, tuition ledger and admin dashboard, backed by Supabase and PostgreSQL.'],
      ['Lumina Electric', 'A company site with service pages, service-area lookup, appointment requests and reviews, built with React and Tailwind.'],
      ['Summer Crest mobile', 'A React Native prototype for school dates, tuition and conference booking, built with Expo.'],
    ],
  },
  {
    when: '2019 to now',
    where: 'CarMax',
    role: 'Lead Transaction Support Analyst',
    text: 'Analyze KPIs, troubleshoot systems and support cross-functional teams using Salesforce and Power BI.',
  },
];

const education = [
  ['2026 to now', 'Master of Computer Science', 'Emory University'],
  ['2022 to 2023', 'Certificate in Full Stack Web Development', 'Georgia Institute of Technology'],
  ['2018 to 2022', 'BBA in Finance', 'Georgia Gwinnett College'],
];

const skills = [
  ['Interfaces', 'React, React Native, Expo, JavaScript, TypeScript, HTML, CSS, Tailwind'],
  ['Servers and data', 'Node.js, Express, PostgreSQL, MySQL, MongoDB, Supabase'],
  ['Everyday tools', 'Git, GitHub, Figma, Postman, Salesforce, Power BI'],
];

function ResumePage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="resume">
      <h1>Landon Murray</h1>
      <p className="resume-lead">Full-stack engineer, Atlanta, Georgia</p>
      <p className="social">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={LINKEDIN}>LinkedIn</a><a href={GITHUB}>GitHub</a>
      </p>

      <h2>Experience</h2>
      {experience.map((job) => (
        <article className="entry" key={job.where}>
          <p className="when">{job.when}</p>
          <div>
            <h3>{job.where}</h3>
            <p className="role">{job.role}</p>
            <p>{job.text}</p>
            {job.items && (
              <dl>{job.items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
            )}
          </div>
        </article>
      ))}

      <h2>Education</h2>
      {education.map(([when, what, where]) => (
        <article className="entry" key={what}>
          <p className="when">{when}</p>
          <div><h3>{what}</h3><p>{where}</p></div>
        </article>
      ))}

      <h2>Skills</h2>
      {skills.map(([name, text]) => (
        <article className="entry" key={name}><p className="when">{name}</p><p>{text}</p></article>
      ))}
    </main>
  );
}

export default ResumePage;
