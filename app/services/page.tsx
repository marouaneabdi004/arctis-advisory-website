"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GitBranch,
  Layers,
  Package,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ChevronDown,
  HelpCircle,
  Compass,
} from "lucide-react";

export default function ServicesPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const services = [
    {
      id: "architecture",
      title: "Architecture & Intégration",
      icon: GitBranch,
      badge: "Architecture",
      description:
        "Concevoir des architectures cohérentes et des mécanismes d'intégration robustes entre applications, plateformes et partenaires.",
      deliverables: [
        "Architecture cible & cartographie des flux",
        "Design API, event-driven, batch & file",
        "Principes et patterns d'intégration",
        "Roadmap de transformation & migration",
      ],
    },
    {
      id: "transformation",
      title: "Transformation IT & Cadrage",
      icon: Layers,
      badge: "Transformation",
      description:
        "Transformer un besoin métier complexe en une trajectoire IT claire, réaliste et exécutable.",
      deliverables: [
        "Assessment AS-IS / TO-BE",
        "Cadrage fonctionnel & technique",
        "Business / IT alignment",
        "Roadmap & gouvernance",
      ],
    },
    {
      id: "delivery",
      title: "Product, Program & Project Delivery",
      icon: Package,
      badge: "Delivery",
      description:
        "Piloter des initiatives digitales complexes de la conception jusqu'à la mise en production.",
      deliverables: [
        "Requirements, backlog & user stories",
        "Planification & gestion des dépendances",
        "Tests E2E / UAT & readiness",
        "Cutover, go-live & coordination",
      ],
    },
    {
      id: "retail",
      title: "Omnichannel & Retail Technology",
      icon: ShoppingBag,
      badge: "Retail & Omnichannel",
      description:
        "Accompagner la transformation des parcours et plateformes retail dans des écosystèmes omnicanaux complexes.",
      deliverables: [
        "OMS, Marketplace & Order Management",
        "POS, stock, commandes & retours",
        "Clienteling & parcours omnicanaux",
        "Intégration partenaires & plateformes",
      ],
    },
  ];

  const faqs = [
    {
      q: "Comment intervenez-vous sur un projet de transformation IT ?",
      a: "Nous intervenons depuis le cadrage initial jusqu'à la mise en production. Notre approche commence toujours par bien comprendre les enjeux métier avant de définir la solution technique, pour garantir des décisions alignées et exécutables.",
    },
    {
      q: "Quelle est la différence entre vos missions d'architecture et de delivery ?",
      a: "Les missions d'architecture visent à définir la cible, les flux et les principes d'intégration. Les missions de delivery se concentrent sur le pilotage de la réalisation, la gestion des dépendances et la coordination jusqu'au go-live. Nous intervenons souvent sur les deux.",
    },
    {
      q: "Avez-vous une expertise sectorielle spécifique ?",
      a: "Oui. Nous avons une expertise forte dans les environnements Retail, Luxury, E-commerce et Marketplaces, avec une connaissance approfondie des systèmes OMS, POS, WMS, et des parcours omnicanaux. Nous intervenons aussi sur des programmes IT d'entreprise plus larges.",
    },
    {
      q: "Intervenez-vous en mode régie ou en mission de conseil ?",
      a: "Nous intervenons principalement en mode mission avec une responsabilité claire sur le périmètre confié. Nous ne nous limitons pas aux recommandations : nous accompagnons les équipes jusqu'à l'exécution et la mise en production.",
    },
  ];

  return (
    <div className="space-y-24 pb-20 pt-8">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-grid-pattern py-16">
        <div className="glow-compass top-0 left-1/4 opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>Expertises & Services</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-serif-heading leading-tight">
            De la stratégie IT{" "}
            <span className="text-gradient">à l&apos;exécution</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Une expertise à l&apos;intersection du métier, de l&apos;architecture et du delivery pour sécuriser les transformations digitales complexes.
          </p>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {services.map((service, index) => {
          const IconComp = service.icon;
          const isEven = index % 2 === 0;
          return (
            <div
              key={service.id}
              id={service.id}
              className={`bg-arctis-card border border-slate-800 rounded-3xl p-8 sm:p-12 backdrop-blur-xl transition-all duration-300 scroll-mt-28 hover:border-cyan-500/20 ${
                isEven ? "" : "bg-slate-900/80"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* Info Column */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
                    <IconComp className="w-4 h-4" />
                    <span>{service.badge}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif-heading">
                    {service.title}
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="btn-primary text-xs py-2.5 px-4"
                    >
                      <span>Échanger sur ce besoin</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Deliverables Column */}
                <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 sm:p-8 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Livrables clés
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 bg-slate-900/50 p-3.5 rounded-xl border border-slate-800/50"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-200 leading-relaxed font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950 border border-cyan-500/30 rounded-3xl p-8 sm:p-14 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="glow-compass top-0 right-0 opacity-20"></div>
          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-extrabold text-cyan-400 uppercase tracking-widest">
              ARCTIS Advisory
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif-heading tracking-tight">
              Un projet de transformation IT ?
            </h2>
            <p className="text-slate-300 text-sm">
              Échangeons sur vos enjeux, votre contexte et la meilleure façon de vous accompagner.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="btn-primary text-xs py-3.5 px-8">
                <span>ÉCHANGER AVEC NOUS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <HelpCircle className="w-4 h-4" />
            <span>Foire aux questions</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white font-serif-heading">
            Questions Fréquentes
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-bold text-white flex items-center justify-between gap-4 text-sm sm:text-base hover:text-cyan-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-cyan-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 border-t border-slate-800/60 pt-4 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
