'use client';
import { useRef, useState } from 'react';
import {
  pillars,
  techs,
  standout,
  projects,
  jobs,
  testimonials,
  faqs,
} from '@/lib/content';
import { Arrow, ArrowLeft, Check, Cross, Minus, Plus, Star } from './Icons';

function Intro() {
  return (
    <section id='about' className='intro'>
      <p>
        I build <mark>clean</mark>, fast, and user-friendly websites by turning
        designs into <mark>responsive code</mark> 🎨 that works beautifully on
        every device 🌟
      </p>
    </section>
  );
}

function Pillars() {
  return (
    <section className='pillars'>
      {pillars.map((p) => (
        <div className='pillar' key={p.title}>
          <span className='emoji'>{p.icon}</span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </div>
      ))}
    </section>
  );
}

function Tech() {
  const track = useRef<HTMLDivElement>(null);
  const go = (d: number) =>
    track.current?.scrollBy({ left: d * 235, behavior: 'smooth' });
  return (
    <section id='skill' className='tech'>
      <div className='sec-head center'>
        <h2>Code, Design, and Everything in Between</h2>
        <p>The tools and technologies I use to bring ideas to life.</p>
      </div>
      <div className='tech-track' ref={track}>
        {techs.map((t, i) => (
          <article
            key={t.name}
            className={'tech-card' + (i % 2 === 0 ? ' gold' : '')}
          >
            <span className='tech-ico'>
              {t.icon ? (
                <img src={`/figma/${t.icon}.png`} alt='' />
              ) : (
                <b>{t.name[0]}</b>
              )}
            </span>
            <h3>{t.name}</h3>
            <p>{t.text}</p>
          </article>
        ))}
      </div>
      <div className='arrows'>
        <button className='round' aria-label='Previous' onClick={() => go(-1)}>
          <ArrowLeft size={24} />
        </button>
        <button className='round' aria-label='Next' onClick={() => go(1)}>
          <Arrow size={24} />
        </button>
      </div>
    </section>
  );
}

function Standout() {
  return (
    <section className='standout'>
      <div className='sec-head center'>
        <h2>More Than Just Code</h2>
        <p>Here’s what sets working with me apart.</p>
      </div>
      <div className='vs'>
        <div className='col me'>
          <div className='col-head'>
            <span className='avatar'>
              <img src='/figma/standout-portrait.png' alt='' />
            </span>
            <h3>With Me</h3>
          </div>
          <ul>
            {standout.me.map((s) => (
              <li key={s}>
                <Check />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className='col other'>
          <div className='col-head'>
            <span className='avatar ph' />
            <h3>Another Talent</h3>
          </div>
          <ul>
            {standout.other.map((s) => (
              <li key={s}>
                <Cross />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id='projects' className='projects'>
      <div className='proj-head'>
        <div>
          <h2>
            Design to <em>Code Accuracy</em>
          </h2>
          <p>
            We translated design mockups into pixel-perfect, responsive
            components, ensuring a smooth user experience across all devices.
          </p>
        </div>
        <a className='seeall' href='/portfolio'>
          See All{' '}
          <i>
            <Arrow size={22} color='#fff' />
          </i>
        </a>
      </div>
      <div className='proj-grid'>
        {projects.map((p) => (
          <a className='pcard' key={p.title} href={p.href}>
            <div className='pimg'>
              <img
                className='ribbon-img'
                src='/figma/best-portfolio.png'
                alt='Best Portfolio'
              />
              <img src={`/figma/${p.img}`} alt={p.title} />
            </div>
            <div className='pinfo'>
              <div>
                <h3>{p.title}</h3>
                <hr />
                <p>{p.tag}</p>
              </div>
              <i>
                <Arrow size={24} color='#fff' />
              </i>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className='exp'>
      <div className='exp-head'>
        <h2>
          Experiences That <em>Shaped Me</em>!
        </h2>
        <p>
          From startups to side projects, every step has been a chance to learn,
          build, and level up.
        </p>
      </div>
      <div className='jobs'>
        {jobs.map((j, i) => (
          <div className='job' key={i}>
            <div className='job-t'>
              <span>{j.period}</span>
              <b>{j.role}</b>
            </div>
            <div className='job-l'>
              <div>
                <img src={`/figma/${j.logo}`} alt={j.company} />
              </div>
            </div>
            <p>{j.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const n = testimonials.length;
  return (
    <section className='testi'>
      <div className='sec-head center'>
        <h2>What They Say About Working With Me</h2>
        <p>
          Real words from clients, teammates, and mentors I’ve collaborated with
          on various projects.
        </p>
      </div>
      <div className='stack'>
        <div className='card'>
          <div className='stars'>
            {[0, 1, 2, 3, 4].map((k) => (
              <Star key={k} />
            ))}
          </div>
          <blockquote>“{t.quote}”</blockquote>
          <img className='av' src='/figma/avatar-sarah.png' alt='' />
          <b>{t.name}</b>
          <span>{t.role}</span>
        </div>
      </div>
      <div className='arrows'>
        <button
          className='round'
          aria-label='Previous'
          disabled={n < 2}
          onClick={() => setI((i + n - 1) % n)}
        >
          <ArrowLeft size={24} />
        </button>
        <button
          className='round'
          aria-label='Next'
          disabled={n < 2}
          onClick={() => setI((i + 1) % n)}
        >
          <Arrow size={24} />
        </button>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id='faq' className='faq'>
      <div className='sec-head center'>
        <h2>Let’s Clear Things Up</h2>
        <p>
          I’ve answered a few questions that usually come up when working with a
          frontend developer like me.
        </p>
      </div>
      <div className='acc'>
        {faqs.map((f, k) => (
          <div className={'acc-i' + (open === k ? ' on' : '')} key={f.q}>
            <button
              className='acc-b'
              aria-expanded={open === k}
              onClick={() => setOpen(open === k ? -1 : k)}
            >
              <span className='num'>{String(k + 1).padStart(2, '0')}</span>
              <span className='q'>{f.q}</span>
              <span className='tg'>{open === k ? <Plus /> : <Minus />}</span>
            </button>
            <div className='acc-a'>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Sections() {
  return (
    <>
      <Intro />
      <Pillars />
      <Tech />
      <Standout />
      <Projects />
      <Experience />
      <Testimonials />
      <Faq />
    </>
  );
}
