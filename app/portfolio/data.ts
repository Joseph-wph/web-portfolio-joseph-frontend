// ====== DATA HALAMAN PORTFOLIO ======
// Edit di sini saja:
//  - href  : link portofolio kamu (mis. "https://websitekamu.com"); link http(s) terbuka di tab baru
//  - img   : nama file gambar di folder /public (mis. "/figma/project-4.png" atau "/portfolio/web-1.png")
//  - title / tag : teks di card
// Tambah atau hapus baris untuk menambah/mengurangi card.
export type Project = { title: string; tag: string; img: string; href: string };

export const allProjects: Project[] = [
  {
    title: 'Sena Tama Konsultindo',
    tag: 'Web Development',
    img: '/figma/project-1.png',
    href: 'https://www.senatamakonsultindo.com/',
  },
  {
    title: 'Movie Explorer',
    tag: 'Web Development',
    img: '/figma/project-2.png',
    href: 'https://movie-explorer-app-taupe.vercel.app/',
  },
  {
    title: 'Primal Training',
    tag: 'Web Development',
    img: '/figma/project-3.png',
    href: 'https://fitness-app-eight-brown.vercel.app/',
  },
  {
    title: 'Optimal Tax Solutions',
    tag: 'Web Development',
    img: '/figma/project-4.png',
    href: 'https://optimal-tax-solutions.vercel.app/',
  },
  {
    title: 'Portfolio Web',
    tag: 'Web Development',
    img: '/figma/project-5.png',
    href: 'https://web-portofolio-sample1.vercel.app/',
  },
  {
    title: 'Social Media Web',
    tag: 'Web Development',
    img: '/figma/project-6.png',
    href: 'https://sociality-web.vercel.app/',
  },
];
