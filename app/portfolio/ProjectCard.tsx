import type { Project } from './data';

const ArrowRight = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    stroke='#fff'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden
  >
    <path d='M5 12h14M13 6l6 6-6 6' />
  </svg>
);

export default function ProjectCard({ p }: { p: Project }) {
  const external = /^https?:/.test(p.href);
  return (
    <a
      className='pf-card'
      href={p.href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <div className='pf-img'>
        <img
          className='pf-ribbon-img'
          src='/figma/best-portfolio.png'
          alt='Best Portfolio'
        />
        <img src={p.img} alt={p.title} />
      </div>
      <div className='pf-info'>
        <div>
          <h3>{p.title}</h3>
          <hr />
          <p>{p.tag}</p>
        </div>
        <i>
          <ArrowRight />
        </i>
      </div>
    </a>
  );
}
