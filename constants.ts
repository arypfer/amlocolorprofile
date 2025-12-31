import { Bundle, Testimonial } from './types';

export const BUNDLES: Bundle[] = [
  {
    id: 'cineva',
    name: 'Seri Cineva',
    description: 'Emulasi sinematik yang terinspirasi film bioskop modern. Shadow yang kaya dan warna kulit (skin-tone) yang natural.',
    count: 11,
    image: 'https://picsum.photos/800/600?random=1',
    features: ['Film Emulation', 'Teal & Orange', 'Deep Blacks']
  },
  {
    id: 'proxima',
    name: 'Seri Proxima',
    description: 'Tone bersih, futuristik dengan kejernihan tinggi. Sempurna untuk fotografi arsitektur, gadget, dan minimalis.',
    count: 6,
    image: 'https://picsum.photos/800/600?random=2',
    features: ['High Clarity', 'Desaturated Blues', 'Clean Whites']
  },
  {
    id: 'vantage',
    name: 'Seri Vantage',
    description: 'Profil bold khusus travel. Buat foto pemandangan dan petualanganmu tampil pop di layar HP manapun.',
    count: 5,
    image: 'https://picsum.photos/800/600?random=3',
    features: ['Vibrant Colors', 'Contrast Boost', 'Golden Hour']
  },
  {
    id: 'nebula',
    name: 'Seri Nebula',
    description: 'Kesan dreamy, lembut, dan atmosferik. Memberikan efek glow halus untuk foto portrait dan malam hari.',
    count: 4,
    image: 'https://picsum.photos/800/600?random=4',
    features: ['Soft Highlights', 'Moody Tones', 'Dreamy Fade']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sari Handayani",
    role: "Fotografer Wedding",
    content: "Preset Cineva benar-benar mengubah workflow saya. Dulu ngedit butuh berjam-jam, sekarang hitungan detik hasilnya sudah pro banget.",
    rating: 5
  },
  {
    id: 2,
    name: "Dimas Pratama",
    role: "Travel Vlogger",
    content: "Vantage adalah andalan gue. Bikin foto HP berasa kayak jepretan kamera mirrorless mahal. Worth it parah.",
    rating: 5
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Portrait Artist",
    content: "Nebula kasih mood yang susah banget ditiru manual. Skin tone tetap aman tapi nuansanya magis banget.",
    rating: 5
  }
];