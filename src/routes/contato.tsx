import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SITE, waLink } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/contato")({
  head: () => ({ meta: [{ title: "Contato | AutoPrime Veículos" }, { name: "description", content: "Fale com a AutoPrime e tire suas dúvidas sobre seminovos e financiamento." }, { property: "og:title", content: "Contato | AutoPrime" }, { property: "og:description", content: "Fale com nossos consultores." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Contato,
});
function Contato() {
  const [nome,setNome]=useState(""); const [msg,setMsg]=useState("");
  return <><PageHero kicker="Contate-nos" title="Vamos conversar" /><section className="mx-auto grid max-w-5xl gap-10 px-6 py-12 md:grid-cols-2"><div><h2 className="font-display text-3xl">AutoPrime Veículos</h2><p className="mt-4">{SITE.endereco}</p><p>{SITE.horario}</p><p className="mt-4">{SITE.telefone}</p><a href={`mailto:${SITE.email}`} className="text-primary">{SITE.email}</a><div className="mt-6 flex flex-wrap gap-4">{[["Instagram",SITE.instagram],["Facebook",SITE.facebook],["WhatsApp",waLink("Olá!")],["YouTube",SITE.youtube],["TikTok",SITE.tiktok]].map(([n,url])=><a key={n} href={url} target="_blank" rel="noreferrer" className="font-bold text-primary underline">{n}</a>)}</div></div><form className="space-y-4" onSubmit={e=>{e.preventDefault();window.open(waLink(`Olá, sou ${nome}. ${msg}`),"_blank","noopener,noreferrer");}}><label className="block">Nome<input required value={nome} onChange={e=>setNome(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-card p-3" /></label><label className="block">Mensagem<textarea required value={msg} onChange={e=>setMsg(e.target.value)} rows={5} className="mt-1 w-full rounded-md border border-input bg-card p-3" /></label><Button type="submit" className="w-full">Continuar no WhatsApp</Button></form></section></>;
}
