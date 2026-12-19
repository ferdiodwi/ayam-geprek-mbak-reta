import type { LandingPayload } from "../lib/helpers";

export const navigation = [
  ["Beranda", "beranda"],
  ["Menu", "menu"],
  ["Tentang Kami", "tentang"],
  ["Galeri", "galeri"],
  ["Kontak", "kontak"],
];

export type Dish = {
  name: string;
  description: string;
  category: string;
  price: number | null;
  photo: string;
};

// Masukkan harga dalam rupiah setelah dikonfirmasi oleh Abati.
export const menu: Dish[] = [
  {
    name: "Ayam Geprek",
    description: "Ayam goreng gurih yang digeprek bersama sambal pedas.",
    category: "Ayam Geprek",
    price: null,
    photo: "/abati/menu.webp",
  },
];

export const gallery = [
  ["renyah", "Tekstur renyah ayam goreng keemasan"],
  ["sendok", "Sesendok sambal merah dari cobek"],
  ["cobek", "Ayam digeprek bersama sambal"],
  ["sajian", "Ayam geprek di atas daun pisang"],
  ["ulek", "Cabai diulek dalam cobek batu"],
  ["detail", "Sambal di atas potongan ayam renyah"],
];

const steps = [
  { title: "Pilih Menu", description: "Lihat menu dan tentukan pilihanmu." },
  { title: "Catat Pesanan", description: "Atur jumlah porsi, lalu salin catatan pesananmu." },
  { title: "Konfirmasi ke Abati", description: "Saat kontak resmi tersedia, kirim catatanmu untuk memastikan harga dan ketersediaan." },
];

const questions = [
  {
    title: "Apa saja menu Ayam Geprek Abati?",
    description: "Saat ini kamu bisa melihat Ayam Geprek di halaman menu. Daftar lengkap dan harga akan menyusul.",
  },
  {
    title: "Bisa pilih sambal atau level pedas?",
    description: "Pilihan sambal dan level pedas belum dikonfirmasi oleh Abati.",
  },
  {
    title: "Bagaimana cara memesan?",
    description: "Tekan “Pesan Sekarang”, pilih jumlah porsi, lalu salin catatannya. Pesanan belum bisa dikirim lewat situs ini.",
  },
  {
    title: "Di mana lokasi dan kapan Abati buka?",
    description: "Alamat dan jam buka akan dicantumkan di bagian Kontak setelah dikonfirmasi oleh Abati.",
  },
];

export const site: LandingPayload = {
  name: "Ayam Geprek Abati",
  slug: "ayam-geprek-abati",
  pages: [{
    title: "Ayam Geprek Abati",
    slug: "home",
    is_home: true,
    sections: [
      { type: "hero", blocks: [{
        title: "Gurihnya dapat.\nPedasnya nampol.",
        description: "Nikmati ayam geprek dengan cita rasa gurih dan pedas untuk menemani waktu makanmu.",
        image_url: "/abati/geprek.webp",
      }] },
      { type: "signature", blocks: [{
        title: "Kenalan sama\njagoan kami.",
        image_url: "/abati/detail.webp",
      }] },
      { type: "about", blocks: [{
        title: "Sekali geprek.\nSusah lupa.",
        description: "Ayam Geprek Abati hadir untuk menemani waktu makanmu dengan sajian ayam geprek yang gurih dan pedas.",
        image_url: "/abati/ulek.webp",
      }] },
      { type: "menu", blocks: [{ title: "Makan apa hari ini?" }] },
      { type: "sambal", blocks: [{
        title: "Pedas sesuai\nselera.",
        description: "Sambal jadi teman ayam geprek yang gurih. Suka pedasnya pelan-pelan? Coba sedikit dulu di suapan pertama.",
        image_url: "/abati/sambal.webp",
      }] },
      { type: "gallery", blocks: [{ title: "Bikin ngiler." }] },
      { type: "steps", blocks: [{ title: "Laper? Tinggal pesan.", items: steps }] },
      { type: "faq", blocks: [{ title: "Ada yang mau\nditanyakan?", items: questions }] },
      { type: "contact", blocks: [{
        title: "Udah siap\ndigeprek?",
        description: "Saatnya pilih ayam geprek favoritmu.",
        image_url: "/abati/geprek.webp",
      }] },
    ],
  }],
};
