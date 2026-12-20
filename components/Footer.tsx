import { site } from '@/lib/content';
import { Social } from './Icons';

export default function Footer() {
  return (
    <footer className='footer'>
      <p>
        © {new Date().getFullYear()} {site.fullName}. All rights reserved.
      </p>
      <div className='soc'>
        {site.socials.map((s) => (
          <a key={s.name} href={s.href} aria-label={s.name}>
            <Social name={s.name} />
          </a>
        ))}
      </div>
    </footer>
  );
}
