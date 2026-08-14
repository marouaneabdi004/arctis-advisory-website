import React from "react";
import Link from "next/link";
import {
  Globe,
  ShoppingCart,
  Hotel,
  Building2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function SectorsPage() {
  const sectors = [
    {
      title: "Luxury & Retail",
      icon: ShoppingCart,
      desc: "Transformation omnicanale, clienteling, stock, commandes, retours et intégration des écosystèmes retail.",
      highlights: [
        "Omnichannel & Clienteling",
        "POS / OMS / WMS",
        "Stock & Order Management",
      ],
      color: "cyan",
    },
    {
      title: "E-commerce & Marketplaces",
      icon: Globe,
      desc: "Conception et évolution d'écosystèmes connectant marques, marketplaces, plateformes et systèmes internes.",
      highlights: [
        "Marketplace integrations",
        "Order & inventory flows",
        "Partner connectivity",
      ],
      color: "blue",
    },
    {
      title: "Hospitality & Services",
      icon: Hotel,
      desc: "Accompagnement de plateformes digitales distribuées et de parcours clients impliquant de nombreux partenaires et systèmes.",
      highlights: [
        "Distribution platforms",
        "Partner integrations",
        "Customer journeys",
      ],
      color: "indigo",
    },
    {
      title: "Enterprise IT",
      icon: Building2,
      desc: "Transformation de systèmes d'information complexes impliquant de multiples équipes, applications et dépendances.",
      highlights: [
        "Architecture & Integration",
        "Transformation Roadmaps",
        "Program Delivery",
      ],
      color: "violet",
    },
  ];

  const colorMap: Record<string, { bg: string; border: string; text: string; highlight: string }> = {
    cyan: {
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/30",
      text: "text-cyan-400",
      highlight: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    },
    blue: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      text: "text-blue-400",
      highlight: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    },
    indigo: {
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/30",
      text: "text-indigo-400",
      highlight: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    },
    violet: {
      bg: "bg-violet-500/10",
      border: "border-violet-500/30",
      text: "text-violet-400",
      highlight: "bg-violet-500/20 text-violet-400 border-violet-500/30",
    },
  };

  return (
    <div className="space-y-24 pb-20 pt-8">

      {/* HERO */}
      <section className="relative overflow-hidden bg-grid-pattern py-16">
        <div className="glow-compass top-0 right-1/3 opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
            <Globe className="w-3.5 h-3.5" />
            <span>Secteurs & Environnements</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-serif-heading leading-tight">
            Des environnements où{" "}
            <span className="text-gradient">technologie et métier sont étroitement liés</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            ARCTIS Advisory intervient sur des transformations digitales nécessitant une compréhension fine des processus métier, des systèmes et de leurs interactions.
          </p>
        </div>
      </section>

      {/* SECTORS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sectors.map((sector, idx) => {
            const IconComp = sector.icon;
            const c = colorMap[sector.color];
            return (
              <div
                key={idx}
                className="bg-arctis-card border border-slate-800 rounded-2xl p-8 space-y-6 flex flex-col justify-between hover:border-cyan-500/40 transition-colors group"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center ${c.text}`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-serif-heading">
                    {sector.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{sector.desc}</p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    {sector.highlights.map((h, i) => (
                      <span
                        key={i}
                        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md border ${c.highlight}`}
                      >
                        <CheckCircle2 className="w-3 h-3 shrink-0" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-800/80">
                  <Link
                    href="/contact"
                    className="text-xs font-bold text-cyan-400 hover:text-white flex items-center gap-1.5 transition-colors"
                  >
                    <span>Échanger sur ce secteur</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950 border border-cyan-500/30 rounded-3xl p-8 sm:p-14 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="glow-compass top-0 left-0 opacity-20"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-extrabold text-cyan-400 uppercase tracking-widest">
              Un projet de transformation IT ?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif-heading">
              Parlons de votre contexte et de vos enjeux.
            </h2>
            <p className="text-slate-300 text-sm">
              Quelle que soit la maturité de votre projet, nous pouvons vous aider à clarifier la situation et définir une trajectoire réaliste.
            </p>
            <div className="flex justify-center pt-2">
              <Link href="/contact" className="btn-primary text-xs py-3 px-8">
                <span>ÉCHANGER AVEC NOUS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
