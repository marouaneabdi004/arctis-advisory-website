import React from "react";
import Link from "next/link";
import {
  Compass,
  Target,
  Lightbulb,
  Handshake,
  Wrench,
  ArrowRight,
  CheckCircle2,
  Clock,
} from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      title: "Clarté",
      icon: Lightbulb,
      description:
        "Rendre les problématiques complexes compréhensibles afin de faciliter les décisions.",
    },
    {
      title: "Pragmatisme",
      icon: Wrench,
      description:
        "Concevoir des solutions adaptées au contexte réel plutôt qu'une architecture théorique idéale.",
    },
    {
      title: "Ownership",
      icon: Target,
      description:
        "Prendre la responsabilité du sujet de bout en bout, du cadrage jusqu'à l'exécution.",
    },
    {
      title: "Collaboration",
      icon: Handshake,
      description:
        "Créer l'alignement entre équipes métier, produit, architecture, data et engineering.",
    },
  ];

  const milestones = [
    {
      period: "2018–2020",
      title: "Plateformes digitales & distribution",
      desc: "Premières expériences sur des systèmes à grande échelle et des écosystèmes fortement intégrés.",
    },
    {
      period: "2020–2022",
      title: "Transformation Retail & Omnichannel",
      desc: "Pilotage de transformations SI autour du pricing, de l'order management et des parcours omnicanaux.",
    },
    {
      period: "2022–2024",
      title: "Marketplaces & System Integration",
      desc: "Conception et delivery d'intégrations complexes entre plateformes, partenaires et systèmes internes.",
    },
    {
      period: "2024–2026",
      title: "Luxury, Architecture & Transformation",
      desc: "Pilotage de produits et programmes IT internationaux dans des environnements retail et luxury complexes.",
    },
    {
      period: "2026",
      title: "Création d'ARCTIS Advisory",
      desc: "Création d'un cabinet indépendant dédié à la transformation IT, l'architecture et au delivery.",
      highlight: true,
    },
  ];

  const tags = [
    "IT Transformation",
    "Architecture & Integration",
    "Omnichannel & Retail",
    "Product & Program Delivery",
  ];

  return (
    <div className="space-y-24 pb-20 pt-8">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-grid-pattern py-16">
        <div className="glow-compass top-0 right-1/4 opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
                <Compass className="w-3.5 h-3.5" />
                <span>À propos d&apos;ARCTIS Advisory</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight font-serif-heading">
                Un cabinet indépendant au{" "}
                <span className="text-gradient">croisement du métier, de l&apos;architecture et de la technologie</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                ARCTIS Advisory accompagne les entreprises dans leurs transformations IT, depuis la compréhension du besoin jusqu&apos;à la conception de la solution et son déploiement.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Notre approche combine vision métier, compréhension des systèmes d&apos;information et maîtrise du delivery afin de transformer des environnements complexes en trajectoires claires et exécutables.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
                  <p className="text-xs text-slate-400 font-medium mb-1">Structure</p>
                  <p className="text-base font-bold text-white">Cabinet indépendant</p>
                </div>
                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
                  <p className="text-xs text-slate-400 font-medium mb-1">Localisation</p>
                  <p className="text-base font-bold text-white">Paris <span className="text-slate-400 font-normal">•</span> International</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-arctis-card border border-slate-800 rounded-3xl p-8 space-y-6 backdrop-blur-xl relative shadow-2xl">
                <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-4 font-serif-heading">
                  Notre raison d&apos;être
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic">
                  &quot;Rendre les transformations IT complexes plus simples à comprendre, à décider et à exécuter.&quot;
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Créer un lien durable entre Business et IT</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Privilégier des solutions pragmatiques et évolutives</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Accompagner les décisions jusqu&apos;à leur mise en œuvre</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">
            Nos Valeurs
          </span>
          <h2 className="text-3xl font-extrabold text-white font-serif-heading">
            Ce qui guide notre manière de travailler
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const IconComp = v.icon;
            return (
              <div
                key={i}
                className="bg-arctis-card border border-slate-800/80 rounded-2xl p-6 space-y-4 hover:border-cyan-500/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{v.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{v.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">
            L&apos;Expertise
          </span>
          <h2 className="text-3xl font-extrabold text-white font-serif-heading">
            Une expérience construite au cœur de transformations IT complexes
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-arctis-card border border-slate-800 rounded-2xl p-8 flex flex-col space-y-6">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-800/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-extrabold text-2xl font-serif-heading shrink-0">
                OG
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">Omar Ghled</h3>
                <p className="text-sm text-cyan-400 font-semibold">Founder & IT Transformation Consultant</p>
                <a
                  href="https://www.linkedin.com/company/arctis-advisory"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors mt-1"
                  aria-label="LinkedIn Profile"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed border-t border-slate-800 pt-5">
              Plus de 7 années d&apos;expérience dans le pilotage de transformations digitales, l&apos;intégration de systèmes et le delivery de programmes IT au sein d&apos;environnements internationaux complexes.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-[11px] font-semibold text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <Clock className="w-4 h-4" />
            <span>Expérience & Parcours</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white font-serif-heading">
            L&apos;expérience qui a conduit à la création d&apos;ARCTIS Advisory
          </h2>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-800">
          {milestones.map((item, idx) => (
            <div
              key={idx}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div
                className={`flex items-center justify-center w-9 h-9 rounded-full border font-bold text-xs shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg ${
                  item.highlight
                    ? "bg-cyan-500 border-cyan-400 text-slate-950"
                    : "bg-slate-900 border-cyan-500 text-cyan-400"
                }`}
              >
                {idx + 1}
              </div>
              <div
                className={`w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] border p-5 rounded-2xl space-y-1 ${
                  item.highlight
                    ? "bg-cyan-950/30 border-cyan-500/40"
                    : "bg-slate-900/80 border-slate-800"
                }`}
              >
                <span
                  className={`text-xs font-bold ${item.highlight ? "text-cyan-400" : "text-cyan-400"}`}
                >
                  {item.period}
                </span>
                <h4 className="text-base font-bold text-white">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif-heading">
            Un projet de transformation IT ? Parlons-en.
          </h2>
          <div className="flex justify-center">
            <Link href="/contact" className="btn-primary text-xs py-3 px-8">
              <span>ÉCHANGER AVEC NOUS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
