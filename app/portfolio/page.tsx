import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectCard from './ProjectCard';
import { allProjects } from './data';

export const metadata: Metadata = { title: 'All Portfolio' };

export default function PortfolioPage() {
  return (
    <main className='pf-page'>
      <Navbar />
      <header className='pf-hero'>
        <div className='pf-hero-text'>
          <a className='pf-back' href='/#projects'>
            ← Back to Home
          </a>
          <h1>
            My <em>Portfolio</em>
          </h1>
          <p>
            A collection of websites I’ve designed to code, pixel-perfect and
            responsive across all devices.
          </p>
        </div>
        <div className='pf-hero-art'>
          <img
            src='/figma/portfolio-hero.png'
            alt=''
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'right bottom',
            }}
          />
        </div>
      </header>
      <section className='pf-wrap'>
        <div className='pf-grid'>
          {allProjects.map((p, i) => (
            <ProjectCard key={i} p={p} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
