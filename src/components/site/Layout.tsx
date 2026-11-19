import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { FaceIcon, InstaIcon, WhatsIcon, YoutubeIcon } from "./Icons";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/estoque", label: "Estoque" },
  { to: "/simulador", label: "Simulador" },
  { to: "/avaliar", label: "Avaliar usado" },
  { to: "/chat", label: "Chat" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-6xl justify-between px-6 py-1.5 text-xs">
          <span>{SITE.horario}</span><span className="hidden sm:inline">{SITE.telefone} · {SITE.endereco}</span>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-3xl tracking-wide">AUTO<span className="text-primary">PRIME</span></Link>
        <nav className="hidden gap-6 text-sm font-semibold uppercase tracking-wider lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "text-primary" }} className="hover:text-primary">{n.label}</Link>
          ))}
        </nav>
        <Link to="/simulador" className="hidden rounded-md bg-primary px-4 py-2 text-sm font-bold uppercase text-primary-foreground lg:block">Simular</Link>
        <Button variant="outline" aria-label="Abrir menu" onClick={() => setOpen(!open)} className="lg:hidden">{open ? <X /> : <Menu />}</Button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-border px-6 py-3 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-semibold uppercase">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

const SOCIAL = [
  { href: SITE.instagram, label: "Instagram", Icon: InstaIcon },
  { href: SITE.facebook, label: "Facebook", Icon: FaceIcon },
  { href: waLink("Olá! Vim pelo site da AutoPrime."), label: "WhatsApp", Icon: WhatsIcon },
  { href: SITE.youtube, label: "YouTube", Icon: YoutubeIcon },
];

export function SocialRail() {
  return (
    <aside className="fixed left-0 top-1/2 z-20 hidden -translate-y-1/2 flex-col overflow-hidden rounded-r-lg shadow-race md:flex">
      <span className="bg-primary px-2 py-2 text-center font-display text-sm tracking-widest text-primary-foreground [writing-mode:vertical-rl] rotate-180">Siga a gente</span>
      {SOCIAL.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}
          className="group flex items-center bg-secondary p-3 text-secondary-foreground transition hover:bg-primary hover:text-primary-foreground">
          <Icon />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all group-hover:ml-2 group-hover:max-w-32">{label}</span>
        </a>
      ))}
    </aside>
  );
}

export function WhatsAppFab() {
  return (
    <a href={waLink("Olá! Preciso de ajuda com um veículo.")} target="_blank" rel="noreferrer" aria-label="Suporte pelo WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 font-bold text-whatsapp-foreground shadow-lg transition hover:scale-105">
      <span className="absolute inset-0 -z-10 motion-safe:animate-ping rounded-full bg-whatsapp opacity-30" />
      <WhatsIcon className="h-6 w-6" /><span className="hidden sm:inline">Suporte</span>
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="race-stripe h-2" />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <span className="font-display text-3xl tracking-wide">AUTO<span className="text-primary">PRIME</span></span>
          <p className="mt-3 text-sm text-secondary-foreground/70">Seminovos revisados com garantia e financiamento que cabe no seu bolso.</p>
          <div className="mt-4 flex gap-3">
            {SOCIAL.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="rounded-full border border-secondary-foreground/20 p-2 hover:border-primary hover:text-primary"><Icon className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-xl tracking-wide">Navegação</h4>
          <ul className="mt-3 space-y-2 text-sm text-secondary-foreground/75">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-xl tracking-wide">Contate-nos</h4>
          <ul className="mt-3 space-y-2 text-sm text-secondary-foreground/75">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" />{SITE.endereco}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4" />{SITE.telefone}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4" />{SITE.email}</li>
            <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0" />{SITE.horario}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-xl tracking-wide">Institucional</h4>
          <ul className="mt-3 space-y-2 text-sm text-secondary-foreground/75">
            <li><Link to="/privacidade" className="hover:text-primary">Política de privacidade</Link></li>
            <li><Link to="/privacidade" className="hover:text-primary">Termos de uso</Link></li>
            <li><Link to="/contato" className="hover:text-primary">Trabalhe conosco</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/10 py-5 text-center text-xs text-secondary-foreground/60">
        © {new Date().getFullYear()} {SITE.nome}. Todos os direitos reservados. CNPJ 00.000.000/0001-00 · Simulações sujeitas à análise de crédito.
      </div>
    </footer>
  );
}

export function PageHero({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <section className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-6xl px-6 md:px-14 py-14">
        <p className="inline-block -skew-x-12 bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">{kicker}</p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl">{title}</h1>
        {sub && <p className="mt-3 max-w-2xl text-secondary-foreground/75">{sub}</p>}
      </div>
      <div className="race-stripe h-1.5" />
    </section>
  );
}
