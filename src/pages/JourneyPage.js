import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import InkPen from '../ink/InkPen';
import projects from '../data/projects';
import { EMAIL, GITHUB, INSTAGRAM, LINKEDIN } from '../data/links';
import portrait from '../images/landon.webp';

const SECTIONS = { '/about': 'about', '/portfolio': 'work' };

const path = [
  {
    year: '2022',
    title: 'Finance degree',
    text: 'BBA in Finance, Georgia Gwinnett College. An econometrics class introduced me to R, and I was hooked.',
    doodle: '0,0 0,100 100,100|10,78 34,50 54,62 92,14|74,14 92,14 92,34',
  },
  {
    year: '2023',
    title: 'Full-stack certificate',
    text: 'Georgia Tech bootcamp, finished with a 4.0. Databases, servers, interfaces and a lot of team projects.',
    doodle: '30,18 4,50 30,82|60,8 42,92|72,18 98,50 72,82',
  },
  {
    year: '2025',
    title: 'MUX Web Studio',
    text: 'My own studio. I design and build sites and apps for small businesses and schools.',
    doodle: '2,10 98,10 98,88 2,88 2,10|2,30 98,30|14,46 52,46|14,60 40,60|64,46 86,46 86,74 64,74 64,46',
  },
  {
    year: '2026',
    title: "Master's at Emory",
    text: "Computer science, in progress. Right now that means AI, data structures and algorithms.",
    doodle: '50,12 100,36 50,60 0,36 50,12|22,48 22,76 50,90 78,76 78,48|92,40 92,78',
  },
  {
    year: '2027',
    title: 'Home Depot',
    text: 'Incoming software engineer intern, joining for summer 2027.',
    doodle: '0,52 50,6 100,52|14,42 14,96 86,96 86,42|40,96 40,62 60,62 60,96',
  },
];

function Lines({ as: Tag = 'h2', lines }) {
  return (
    <Tag className="written" aria-label={lines.join(' ')}>
      {lines.map((line) => <span key={line} data-ink="line" aria-hidden="true">{line}</span>)}
    </Tag>
  );
}

function JourneyPage() {
  const root = useRef(null);
  const { pathname, key } = useLocation();

  useEffect(() => {
    const id = SECTIONS[pathname];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = still ? 'auto' : 'smooth';
    if (id) document.getElementById(id).scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, key]);

  return (
    <main className="journey" ref={root}>
      <InkPen rootRef={root} />

      <section className="hero" data-pad>
        <p className="hello">hi, I'm</p>
        <h1 aria-label="Landon Murray"><span className="name" data-ink="name" data-intro /></h1>
        <p className="tagline">You bring the scribble. I'll write the code.</p>
        <p className="sub">Full-stack engineer in Atlanta and founder of MUX Web Studio.</p>
        <div className="actions">
          <Link className="button" to="/portfolio">See my work</Link>
          <Link className="button ghost" to="/resume">Read my resume</Link>
        </div>
        <p className="hint">Go ahead, draw on the page. Then scroll and the pen keeps going.</p>
      </section>

      <div className="gap gap-first" data-ink="thread" data-join=""
        data-path="10,18 5,46 9,60 13,50 8,44 5,58 3,80 12,97" aria-hidden="true" />

      <section className="about" id="about">
        <div className="about-text">
          <Lines lines={['Started in finance,', 'stayed for the code.']} />
          <p>
            Somewhere in my last semester I realized I was more drawn to building things than
            running financial models. So I followed that into Georgia Tech's full-stack bootcamp,
            then into real client work, which became <span className="nowrap" data-ink="under">MUX Web Studio</span>.
          </p>
          <p>
            I'm earning a master's in computer science
            at <span className="nowrap" data-ink="under">Emory</span>, and in summer 2027 I join Home Depot as
            a software engineer intern. Away from the keyboard I'm
            in the gym, filming lifestyle content or building something for my own brand.
          </p>
        </div>
        <img className="portrait" src={portrait} width="800" height="1000"
          alt="Landon stepping out of a car, adjusting his sunglasses" />
      </section>

      <div className="gap" data-ink="thread" aria-hidden="true"
        data-path="46,0 62,22 52,42 45,30 54,20 58,46 30,60 6,72 8,97" />

      <section className="path" id="path">
        <Lines lines={['How I got here']} />
        <ol>
          {path.map((step, i) => (
            <li key={step.year}>
              <span className="year" data-ink="circle">{step.year}</span>
              <div>
                <h3 data-ink="line">{step.title}</h3>
                <p>{step.text}</p>
                <span className="doodle" data-ink="doodle" data-sharp="" data-path={step.doodle} aria-hidden="true" />
              </div>
              {i < path.length - 1 && (
                <span className={`link ${i % 2 ? 'back' : ''}`} data-ink="thread" aria-hidden="true"
                  data-flip={i % 2 ? undefined : ''}
                  data-path={i % 2
                    ? '100,0 78,30 60,62 53,40 62,28 58,62 22,70 0,100'
                    : '0,0 22,30 40,62 47,40 38,28 42,62 78,70 100,100'} />
              )}
            </li>
          ))}
        </ol>
      </section>

      <div className="gap" data-ink="thread" aria-hidden="true"
        data-path="26,0 44,14 66,26 60,40 52,58 60,66 63,50 50,46 20,64 5,80 8,98" />

      <section className="work" id="work">
        <Lines lines={["What I've built"]} />
        <ul className="cards">
          {projects.map((project) => (
            <li className="card" key={project.title}>
              <img src={project.image} alt={project.alt} width="1000" height="700" />
              <h3>{project.title} <span>{project.year}</span></h3>
              <p>{project.text}</p>
              <p className="stack">{project.stack}</p>
              {(project.live || project.code) && (
                <p className="card-links">
                  {project.live && <a href={project.live} aria-label={`Visit ${project.title}`}>Visit site</a>}
                  {project.code && <a href={project.code} aria-label={`${project.title} code on GitHub`}>View code</a>}
                </p>
              )}
              <span className="tick" data-ink="tick" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      <div className="gap" data-ink="thread" aria-hidden="true"
        data-path="88,0 92,20 66,34 58,54 66,62 69,46 56,42 36,62 24,82 30,99" />

      <section className="contact" id="contact">
        <Lines lines={['Got something', 'you want built?']} />
        <a className="button" href={`mailto:${EMAIL}`} data-ink="circle" data-pad="16">Email me</a>
        <p className="address">{EMAIL}</p>
        <p className="social">
          <a href={LINKEDIN}>LinkedIn</a><a href={GITHUB}>GitHub</a><a href={INSTAGRAM}>Instagram</a>
        </p>
        <span className="signature" data-ink="name" aria-hidden="true" />
      </section>
    </main>
  );
}

export default JourneyPage;
