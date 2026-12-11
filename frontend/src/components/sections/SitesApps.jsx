import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Globe, UtensilsCrossed, Smartphone, MessageCircle, ArrowRight, ExternalLink } from "lucide-react";
import { WHATSAPP_LINK } from "../../lib/constants";

const ITEMS = [
  {
    icon: Globe,
    title: "Sites institucionais e lojas virtuais",
    desc: "Seu negócio com presença profissional na internet: site rápido, bonito no celular e preparado para aparecer nas buscas do Google.",
  },
  {
    icon: UtensilsCrossed,
    title: "Cardápios digitais",
    desc: "Cardápio online com pedido pelo WhatsApp, para restaurantes, lanchonetes e delivery receberem pedidos sem se enrolar.",
  },
  {
    icon: Smartphone,
    title: "Aplicativos e MicroSaaS",
    desc: "Sistemas sob medida para organizar o seu atendimento, agendamentos e clientes, criados do zero para o seu tipo de negócio.",
  },
];

const PROJECTS = [
  {
    name: "FlowOps",
    status: "No ar",
    live: true,
    image: "/projetos/post2-painel.png",
    alt: "Painel do aplicativo FlowOps mostrando trabalhos aguardando aprovação, em produção e concluídos",
    desc: "Aplicativo para profissionais enviarem trabalhos e o cliente aprovar. Veja na hora o que está aguardando aprovação, em produção ou concluído.",
    links: [
      { label: "Conhecer o site", href: "https://site-flowops.deniziosglobal.com.br/" },
      { label: "Abrir o aplicativo", href: "https://flowops.deniziosglobal.com.br/" },
    ],
  },
  {
    name: "Companheiro de Fé",
    status: "No ar",
    live: true,
    image: "/projetos/companheiro-de-fe-celular.png",
    alt: "Página inicial do site Companheiro de Fé, com orações, terço e novenas",
    desc: "Site e aplicativo de orações, terço guiado e novenas com Nossa Senhora Aparecida.",
    links: [
      { label: "Visitar o site", href: "https://companheirodefe.com.br/" },
      { label: "Abrir o aplicativo", href: "https://app.companheirodefe.com.br/" },
    ],
  },
  {
    name: "BuddyDriver",
    status: "Em desenvolvimento",
    live: false,
    image: "/projetos/buddydriver-login.png",
    alt: "Tela de login do aplicativo BuddyDriver, área do motorista",
    desc: "Aplicativo para bares: o cliente escaneia o QR code e pede um motorista que leva ele e o carro para casa.",
    links: [],
  },
];

export const SitesApps = () => {
  return (
    <section
      id="sites-e-apps"
      className="relative py-24 md:py-32 bg-black overflow-hidden"
      data-testid="sitesapps-section"
    >
      <div className="absolute inset-0 circuit-bg opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="text-xs tracking-[0.25em] uppercase text-[#FFD700] mb-4 font-semibold">
            Sites & aplicativos
          </div>
          <h2
            className="font-['Outfit'] text-4xl md:text-5xl font-light text-white tracking-tighter leading-[1.05]"
            data-testid="sitesapps-title"
          >
            Sites e aplicativos que trabalham junto com a{" "}
            <span className="text-gold-shine font-medium">sua automação.</span>
          </h2>
          <p className="mt-6 text-white/60 text-lg leading-relaxed">
            Atender bem no WhatsApp é só o começo. A Denizio's também cria o site e o aplicativo do seu negócio, para o
            cliente te encontrar no Google, fazer o pedido ou agendar, e tudo ficar conectado.
          </p>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card rounded-2xl p-7 hover-gold-border"
                data-testid={`sitesapps-item-${i}`}
              >
                <div className="w-12 h-12 rounded-lg bg-[#FFD700]/10 border border-[#FFD700]/25 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-[#FFD700]" strokeWidth={1.5} />
                </div>
                <h3 className="font-['Outfit'] text-xl font-medium text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-20 max-w-3xl"
        >
          <div className="text-xs tracking-[0.25em] uppercase text-[#FFD700] mb-4 font-semibold">Projetos nossos</div>
          <h3
            className="font-['Outfit'] text-3xl md:text-4xl font-light text-white tracking-tighter leading-[1.1]"
            data-testid="projects-title"
          >
            Projetos criados pela <span className="text-gold-shine font-medium">Denizio's.</span>
          </h3>
          <p className="mt-4 text-white/60 text-base leading-relaxed">
            Sites e aplicativos que a gente desenhou, programou e colocou para funcionar.
          </p>
        </motion.div>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden hover-gold-border flex flex-col"
              data-testid={`project-card-${i}`}
            >
              <div className="aspect-[4/5] bg-black/40 overflow-hidden">
                <img src={p.image} alt={p.alt} loading="lazy" className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h4 className="font-['Outfit'] text-xl font-medium text-white">{p.name}</h4>
                  <span
                    className={
                      p.live
                        ? "text-[11px] font-semibold uppercase tracking-wider rounded-full px-3 py-1 bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30"
                        : "text-[11px] font-semibold uppercase tracking-wider rounded-full px-3 py-1 bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30"
                    }
                  >
                    {p.status}
                  </span>
                </div>
                <p className="text-sm text-white/60 leading-relaxed flex-1">{p.desc}</p>
                {p.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                    {p.links.map((l, j) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#FFD700] font-medium text-sm hover:underline underline-offset-4"
                        data-testid={`project-link-${i}-${j}`}
                      >
                        {l.label} <ExternalLink size={14} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-white/60 text-base leading-relaxed max-w-3xl">
          Para restaurantes, clínicas, barbearias, cabeleireiros, pet shops e outros negócios que querem vender e
          atender melhor.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href={WHATSAPP_LINK("Olá! Quero saber mais sobre site ou aplicativo para o meu negócio.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold rounded-full px-7 py-4 hover:shadow-[0_0_30px_rgba(37,211,102,0.4)] transition-all"
            data-testid="sitesapps-cta"
          >
            <MessageCircle size={18} /> Falar no WhatsApp
          </a>
          <Link
            to="/criacao-de-sites-sao-jose-dos-campos"
            className="inline-flex items-center gap-2 text-[#FFD700] font-medium hover:underline underline-offset-4"
            data-testid="sitesapps-more-sites"
          >
            Criação de sites em SJC <ArrowRight size={16} />
          </Link>
          <Link
            to="/cardapio-digital-restaurantes"
            className="inline-flex items-center gap-2 text-[#FFD700] font-medium hover:underline underline-offset-4"
            data-testid="sitesapps-more-cardapio"
          >
            Cardápio digital <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SitesApps;
