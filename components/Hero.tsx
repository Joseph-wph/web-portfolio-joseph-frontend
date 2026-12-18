'use client';
import { useEffect, useRef } from 'react';
import { site } from '@/lib/content';
import { Arrow, Mic, Mouse } from './Icons';

const techs = ['tech-js', 'tech-css', 'tech-html', 'tech-react'];

function Copy() {
  return (
    <>
      <div className='mic'>
        <Mic />
      </div>
      <h2 className='hi'>Hi, I&apos;m {site.fullName}</h2>
      <p className='hi-p'>{site.intro}</p>
    </>
  );
}
function Stats() {
  return (
    <>
      {site.stats.map((s) => (
        <div className='stat' key={s.l}>
          <b>{s.n}</b>
          <span>{s.l}</span>
        </div>
      ))}
    </>
  );
}
function Contact() {
  return (
    <a className='cta' href='#contact'>
      <span>Contact Me</span>
      <i>
        <Arrow size={22} color='#fff' />
      </i>
    </a>
  );
}

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const fit = () => {
      const s = Math.min(1, el.clientWidth / 1440);
      el.style.setProperty('--s', String(s));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id='home' className='hero' ref={wrap}>
      {/* ===== Desktop / tablet landscape: stage 1440x1024 ===== */}
      <div className='hero-d'>
        <div className='stage'>
          <img className='h-bg' src='/figma/hero-bg.png' alt='' />
          <div className='h-ov' />
          <span className='star s1' />
          <span className='star s2' />
          <div className='pill avail'>
            <i />
            Available for Hire
          </div>
          <div className='techcol'>
            {techs.map((t) => (
              <span key={t}>
                <img src={`/figma/${t}.png`} alt='' />
              </span>
            ))}
          </div>
          <div className='big f'>FRONTEND</div>
          <div className='big d'>DEVELOPER</div>
          <img
            className='portrait'
            src='/figma/hero-portrait.png'
            alt={site.fullName}
          />
          <div className='big d outline' aria-hidden>
            DEVELOPER
          </div>
          <div className='junior'>Junior</div>
          <div className='greet'>
            <Copy />
          </div>
          <div className='stats'>
            <Stats />
            <Contact />
          </div>
          <div className='scroll'>
            Scroll Down <Mouse />
          </div>
        </div>
      </div>

      {/* ===== Mobile ===== */}
      <div className='hero-m'>
        <div className='m-top'>
          <Copy />
        </div>
        <div className='m-stats'>
          <Stats />
        </div>
        <Contact />
        <div className='pill avail'>
          <i />
          Available for Hire
        </div>
        <div className='m-art'>
          <div className='big f'>FRONTEND</div>
          <div className='big d'>DEVELOPER</div>
          <img
            className='portrait'
            src='/figma/hero-portrait.png'
            alt={site.fullName}
          />
          <div className='big d outline' aria-hidden>
            DEVELOPER
          </div>
          <div className='junior'>Junior</div>
          <span className='star s1' />
          <span className='star s2' />
        </div>
        <div className='scroll'>
          Scroll Down <Mouse />
        </div>
      </div>
    </section>
  );
}
