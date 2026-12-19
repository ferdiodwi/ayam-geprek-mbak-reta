"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { ArrowRight, ArrowUp, Menu as MenuIcon, Plus, ShoppingBag, X } from "lucide-react";
import { Brand, Chili, Letters, Rays } from "./brand";
import { menu, navigation, site, type Dish } from "./content/site";
import { Gallery } from "./gallery";
import { usePageMotion } from "./gsap/use-page-motion";
import { blockRenderKey, cleanAsset, sortedBlocks, sortedItems, type SectionComponentProps } from "./lib/helpers";
import { OrderButton, OrderProvider } from "./order";
import "./styles.css";

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sync = () => setActive(window.location.hash.slice(1) || "beranda");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <header id="beranda" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onClick={(event) => {
      if ((event.target as Element).closest("a, .button")) setOpen(false);
    }}>
      <div className="checks" />
      <div className="wrap masthead">
        <Brand />
        <button className="nav-toggle square" ref={toggle} aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <MenuIcon />}
        </button>
        <nav id="navigation" aria-label="Utama" data-open={open}>
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <OrderButton variant="outline"><ShoppingBag size={20} />Pesan Sekarang</OrderButton>
      </div>
    </header>
  );
}

function Hero({ block }: SectionComponentProps) {
  return (
    <section className="hero wrap frame">
      <div className="hero-copy">
        <h1>{block.title?.split("\n").map((line) => <span key={line}>{line} </span>)}</h1>
        <p>{block.description}</p>
        <div className="actions">
          <a className="button" href="#menu">Lihat Menu <ArrowRight /></a>
          <OrderButton variant="outline">Pesan Sekarang</OrderButton>
        </div>
      </div>
      <div className="hero-art">
        <Rays />
        <Image className="dish" src={cleanAsset(block.image_url)} alt="Ilustrasi ayam geprek dengan sambal, nasi dan lalapan dalam tampah" width={1536} height={1024} sizes="(max-width: 760px) 100vw, 56vw" preload />
      </div>
    </section>
  );
}

function Price({ dish }: { dish: Dish }) {
  if (dish.price === null) return <span className="pending">Harga belum tersedia</span>;
  return <strong>Rp{dish.price.toLocaleString("id-ID")}</strong>;
}

function Photo({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="photo">
      <Image src={cleanAsset(src)} alt={alt} fill sizes="(max-width: 760px) 92vw, 48vw" />
    </div>
  );
}

function Signature({ block }: SectionComponentProps) {
  return (
    <section className="signature wrap grid12">
      <Photo src={block.image_url} alt="Sambal merah di atas ayam geprek renyah" />
      <div className="feature-copy">
        <div className="headline"><h2>{block.title}</h2><Chili /></div>
        <div className="feature-name"><h3>{menu[0].name}</h3><Price dish={menu[0]} /></div>
        <p>{menu[0].description}</p>
        <a className="text-link" href="#menu">Lihat Semua Menu <ArrowRight /></a>
      </div>
    </section>
  );
}

function About({ block }: SectionComponentProps) {
  return (
    <section className="about red" id="tentang">
      <div className="wrap grid12">
        <div>
          <Brand />
          <h2>{block.title}</h2>
          <p>{block.description}</p>
        </div>
        <Photo src={block.image_url} alt="Sambal merah diulek di atas cobek batu" />
      </div>
    </section>
  );
}

function Menu({ block }: SectionComponentProps) {
  const [filter, setFilter] = useState("Semua Menu");
  const categories = [...new Set(menu.map((dish) => dish.category))];
  const dishes = menu.filter((dish) => filter === "Semua Menu" || dish.category === filter);

  return (
    <section id="menu" className="wrap menu-section">
      <h2>{block.title}</h2>
      {categories.length > 1 && (
        <div className="filters" role="group" aria-label="Kategori menu">
          {["Semua Menu", ...categories].map((category) => (
            <button key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>
          ))}
        </div>
      )}
      <div className={menu.length === 1 ? "catalog single" : "catalog"} key={filter}>
        {dishes.map((dish) => (
          <article key={dish.name} className="frame">
            <Photo src={dish.photo} alt={`Ilustrasi ${dish.name}`} />
            <div>
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
              <Price dish={dish} />
              <OrderButton dish={dish}>Pesan Sekarang</OrderButton>
            </div>
          </article>
        ))}
      </div>
      <small>Foto hanya sebagai ilustrasi. Daftar menu dan harga lengkap akan menyusul.</small>
    </section>
  );
}

function Sambal({ block }: SectionComponentProps) {
  return (
    <section className="wrap grid12 sambal">
      <div><Chili /><h2>{block.title}</h2><p>{block.description}</p></div>
      <Photo src={block.image_url} alt="Tekstur sambal cabai merah" />
    </section>
  );
}

function Steps({ block }: SectionComponentProps) {
  return (
    <section className="wrap steps" id="cara-pesan">
      <h2>{block.title}</h2>
      <ol>
        {sortedItems(block.items).map((step, index) => (
          <li key={step.title}>
            <span aria-hidden="true">0{index + 1}</span>
            <div><h3>{step.title}</h3><p>{step.description}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function FAQ({ block }: SectionComponentProps) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="faq" className="wrap grid12 faq">
      <div>
        <h2>{block.title}</h2>
        <a className="text-link" href="#kontak">Info Kontak <ArrowRight /></a>
      </div>
      <div>
        {sortedItems(block.items).map(({ title, description }, index) => (
          <div className="question" key={title}>
            <button aria-expanded={active === index} aria-controls={`jawaban-${index}`}
              onClick={() => setActive(active === index ? null : index)}>
              {title} <Plus />
            </button>
            <div className="answer" id={`jawaban-${index}`} aria-hidden={active !== index}>
              <div><p>{description}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact({ block }: SectionComponentProps) {
  return (
    <section id="kontak" className="red contact">
      <div className="wrap grid12">
        <div>
          <h2>{block.title}</h2>
          <p>{block.description}</p>
          <div className="actions">
            <OrderButton>Pesan Sekarang</OrderButton>
            <a className="button outline" href="#menu">Lihat Menu</a>
          </div>
          <small>Kontak resmi Abati belum tersedia. Untuk sementara, kamu bisa menyalin catatan pesanan.</small>
        </div>
        <Image className="dish" src={cleanAsset(block.image_url)} alt="" width={1536} height={1024} sizes="(max-width: 760px) 90vw, 48vw" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="red">
      <div className="wrap">
        <div className="footer-top">
          <Brand />
          <p>Ayam geprek gurih dan pedas untuk menemani waktu makanmu.</p>
          <nav aria-label="Footer">
            {[...navigation.slice(1), ["Cara Pesan", "cara-pesan"], ["FAQ", "faq"]].map(([label, id]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
        </div>
        <Letters />
        <div className="copyright">© Ayam Geprek Abati <a href="#beranda">Ke atas <ArrowUp size={18} /></a></div>
      </div>
      <div className="checks" />
    </footer>
  );
}

const views: Record<string, ComponentType<SectionComponentProps>> = {
  hero: Hero, signature: Signature, about: About, menu: Menu, sambal: Sambal,
  gallery: Gallery, steps: Steps, faq: FAQ, contact: Contact,
};

export function Landing() {
  const rootRef = useRef<HTMLElement>(null);
  usePageMotion(rootRef);
  const pages = [...(site.pages ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <OrderProvider>
      <a href="#main-content" className="skip">Ke konten utama</a>
      <Header />
      <main ref={rootRef} id="main-content" tabIndex={-1}>
        {pages.map((page, pIdx) =>
          [...(page.sections ?? [])]
            .filter((section) => section.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((section, sIdx) => {
              const View = views[section.type ?? ""];
              if (!View) return null;
              return sortedBlocks(section.blocks).map((block, bIdx) => (
                <View key={blockRenderKey(pIdx, sIdx, bIdx)} section={section} block={block} />
              ));
            }),
        )}
      </main>
      <Footer />
    </OrderProvider>
  );
}
