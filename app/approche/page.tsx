import React from "react";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  Search,
  GitMerge,
  Layers,
  Rocket,
  Map,
  BarChart3,
  Settings2,
} from "lucide-react";

export default function ApproachPage() {
  const principles = [
    {
      num: "01",
      title: "Comprendre avant de concevoir",
      desc: "Clarifier les besoins métier, les contraintes et les dépendances avant de définir la solution.",
      icon: Search,
    },
    {
      num: "02",
      title: "Aligner Business & IT",
      desc: "Transformer les enjeux métier en décisions technologiques compréhensibles, réalistes et partagées.",
      icon: GitMerge,
    },
    {
      num: "03",
      title: "Concevoir avec pragmatisme",
      desc: "Privilégier des architectures simples, évolutives et adaptées au contexte réel de l'entreprise.",
      icon: Layers,
    },
    {
      num: "04",
      title: "Aller jusqu'à l'exécution",
      desc: "Ne pas s'arrêter aux recommandations : accompagner les équipes jusqu'à la mise en œuvre et la mise en production.",
      icon: Rocket,
    },
  ];

  const methodology = [
    {
      num: "01",
      title: "Discovery & Framing",
      icon: Map,
      desc: "Analyse du besoin, de l'existant, des enjeux métier, des contraintes et des parties prenantes.",
    },
    {
      num: "02",
      title: "Architecture & Roadmap",
      icon: Settings2,
      desc: "Définition de l'architecture cible, des flux, des principes d'intégration et de la trajectoire de transformation.",
    },
    {
      num: "03",
      title: "Delivery & Governance",
      icon: BarChart3,
      desc: "Pilotage de la réalisation, gestion des dépendances, coordination des équipes et sécurisation du go-live.",
    },
  ];

  return (
    <div className="space-y-24 pb-20 pt-8">

      {/* HERO */}
      <section className="relative overflow-hidden bg-grid-pattern py-16">
        <div className="glow-compass top-0 left-1/3 opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            <span>Notre Approche</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-serif-heading leading-tight">
            De la complexité à des{" "}
            <span className="text-gradient">solutions IT concrètes et durables</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Nous accompagnons les entreprises dans le cadrage, la conception et la mise en œuvre de transformations IT complexes, en créant un lien clair entre enjeux métier, architecture et delivery.
          </p>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((p) => {
            const IconComp = p.icon;
            return (
              <div
                key={p.num}
                className="bg-arctis-card border border-slate-800 rounded-2xl p-8 space-y-4 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <span className="text-3xl font-extrabold text-cyan-400 font-serif-heading leading-none">
                    {p.num}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white">— {p.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 sm:p-14 backdrop-blur-xl">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Notre Méthodologie
            </span>
            <h2 className="text-3xl font-extrabold text-white font-serif-heading">
              Du cadrage à la mise en production
            </h2>
          </div>

          <div className="space-y-6">
            {methodology.map((m) => {
              const IconComp = m.icon;
              return (
                <div
                  key={m.num}
                  className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start gap-4 hover:border-cyan-500/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase bg-cyan-950/60 border border-cyan-500/20 px-2.5 py-0.5 rounded-md">
                        {m.num}
                      </span>
                      <h4 className="text-base font-bold text-white">{m.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link href="/contact" className="btn-primary text-xs py-3 px-8">
              <span>ÉCHANGER SUR VOTRE PROJET</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
