import React from "react";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  GitBranch,
  Layers,
  Package,
  ShoppingBag,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export default function HomePage() {
  const approach = [
    {
      step: "01",
      title: "Comprendre avant de concevoir",
      desc: "Clarifier les besoins métier, les contraintes et les dépendances avant de définir la solution.",
    },
    {
      step: "02",
      title: "Aligner Business & IT",
      desc: "Transformer les enjeux métier en décisions technologiques compréhensibles, réalistes et partagées.",
    },
    {
      step: "03",
      title: "Concevoir avec pragmatisme",
      desc: "Privilégier des architectures simples, évolutives et adaptées au contexte réel de l'entreprise.",
    },
    {
      step: "04",
      title: "Aller jusqu'à l'exécution",
      desc: "Ne pas s'arrêter aux recommandations : accompagner les équipes jusqu'à la mise en œuvre.",
    },
  ];

  const services = [
    {
      icon: GitBranch,
      title: "Architecture & Intégration",
      desc: "Concevoir des architectures cohérentes et des mécanismes d'intégration robustes entre applications, plateformes et partenaires.",
      href: "/services#architecture",
      color: "cyan",
    },
    {
      icon: Layers,
      title: "Transformation IT & Cadrage",
      desc: "Transformer un besoin métier complexe en une trajectoire IT claire, réaliste et exécutable.",
      href: "/services#transformation",
      color: "blue",
    },
    {
      icon: Package,
      title: "Product & Program Delivery",
      desc: "Piloter des initiatives digitales complexes de la conception jusqu'à la mise en production.",
      href: "/services#delivery",
      color: "indigo",
    },
    {
      icon: ShoppingBag,
      title: "Omnichannel & Retail Tech",
      desc: "Accompagner la transformation des parcours retail dans des écosystèmes omnicanaux complexes.",
      href: "/services#retail",
      color: "violet",
    },
  ];

  const colorMap: Record<string, string> = {
    cyan: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400",
    blue: "bg-blue-500/10 border-blue-500/30 text-blue-400",
    indigo: "bg-indigo-500/10 border-indigo-500/30 text-indigo-400",
    violet: "bg-violet-500/10 border-violet-500/30 text-violet-400",
  };

  const sectors = [
    { name: "Luxury & Retail", desc: "OMS, POS, Clienteling, Omnichannel" },
    { name: "E-commerce & Marketplaces", desc: "Order flows, Partner integrations" },
    { name: "Hospitality & Services", desc: "Distribution platforms, Customer journeys" },
    { name: "Enterprise IT", desc: "Architecture, Transformation, Delivery" },
  ];

  return (
    <div className="space-y-28 pb-20">

      {/* HERO SECTION */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden bg-grid-pattern">

        {/* Background glow */}
        <div className="glow-compass top-10 left-1/2 -translate-x-1/2 opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-8">

            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-400 text-xs font-semibold uppercase tracking-widest backdrop-blur-xl">
              <Compass className="w-4 h-4" />
              <span>IT Transformation • Architecture • Delivery</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12] font-serif-heading">
              De la complexité IT <br />
              <span className="text-gradient">à des trajectoires claires</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              ARCTIS Advisory accompagne les entreprises dans leurs transformations IT complexes, de l&apos;architecture et l&apos;intégration jusqu&apos;au pilotage du delivery, avec une expertise particulière des environnements retail, luxury et omnicanaux.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/approche" className="w-full sm:w-auto btn-primary">
                <span>Notre approche</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="w-full sm:w-auto btn-secondary">
                <span>PARLER DE VOTRE PROJET</span>
              </Link>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 max-w-4xl mx-auto text-left">
              <div className="bg-arctis-card border border-slate-800/90 rounded-xl p-4">
                <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block mb-1">Expertise</span>
                <p className="text-lg font-bold text-white">7+ Années</p>
                <p className="text-[11px] text-slate-400">Transformations IT complexes</p>
              </div>
              <div className="bg-arctis-card border border-slate-800/90 rounded-xl p-4">
                <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block mb-1">Domaines</span>
                <p className="text-lg font-bold text-white">4 Expertises</p>
                <p className="text-[11px] text-slate-400">Architecture, Delivery, Retail, IT</p>
              </div>
              <div className="bg-arctis-card border border-slate-800/90 rounded-xl p-4">
                <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block mb-1">Approche</span>
                <p className="text-lg font-bold text-white">Bout en bout</p>
                <p className="text-[11px] text-slate-400">Du cadrage au go-live</p>
              </div>
              <div className="bg-arctis-card border border-slate-800/90 rounded-xl p-4">
                <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider block mb-1">Portée</span>
                <p className="text-lg font-bold text-white">International</p>
                <p className="text-[11px] text-slate-400">Paris & Missions à l&apos;étranger</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/60 border border-slate-800/90 rounded-3xl p-8 sm:p-14 backdrop-blur-xl relative overflow-hidden">

          <div className="max-w-3xl mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest">
              <Compass className="w-4 h-4" />
              <span>Notre Approche</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif-heading">
              De la complexité à des solutions IT concrètes et durables
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Nous créons un lien clair entre enjeux métier, architecture et delivery pour transformer des environnements complexes en trajectoires exécutables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item) => (
              <div
                key={item.step}
                className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-7 space-y-3 hover:border-cyan-500/40 transition-colors"
              >
                <span className="text-xs font-extrabold text-cyan-400 tracking-widest uppercase bg-cyan-950/60 border border-cyan-500/30 px-3 py-1 rounded-md inline-block">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-white pt-1">— {item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-10 text-center">
            <Link
              href="/approche"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-white transition-colors"
            >
              <span>Découvrir notre méthodologie complète</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">
            Expertises & Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif-heading">
            De la stratégie IT à l&apos;exécution
          </h2>
          <p className="text-slate-400 text-sm">
            Une expertise à l&apos;intersection du métier, de l&apos;architecture et du delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const IconComp = s.icon;
            return (
              <div
                key={i}
                className="bg-arctis-card bg-arctis-card-hover rounded-2xl p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${colorMap[s.color]}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{s.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
                </div>
                <Link
                  href={s.href}
                  className="text-xs font-bold text-cyan-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>En savoir plus</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTORS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 sm:p-12 relative overflow-hidden backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">
                Secteurs & Environnements
              </span>
              <h2 className="text-3xl font-extrabold text-white font-serif-heading">
                Des environnements où technologie et métier sont étroitement liés
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Nous intervenons sur des transformations digitales nécessitant une compréhension fine des processus métier, des systèmes et de leurs interactions.
              </p>
              <div className="pt-2">
                <Link href="/nos-clients" className="btn-secondary text-xs">
                  <span>Découvrir nos secteurs</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sectors.map((sector, i) => (
                <div key={i} className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <h4 className="font-bold text-white text-sm">{sector.name}</h4>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed pl-6">{sector.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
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
              Transformons la complexité en trajectoire claire.
            </h2>
            <p className="text-slate-300 text-sm">
              Parlons de votre prochain projet de transformation IT, d&apos;architecture ou de delivery.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="btn-primary text-xs py-3.5 px-8">
                <span>NOUS CONTACTER</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
