import React from "react";
import ContactForm from "@/components/ContactForm";
import {
  Mail,
  MapPin,
  Compass,
} from "lucide-react";

export default function ContactPage() {
  return (
    <div className="space-y-16 pb-20 pt-8">

      {/* HERO HEADER */}
      <section className="relative overflow-hidden bg-grid-pattern py-12">
        <div className="glow-compass top-0 left-1/3 opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            <span>Contact</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-serif-heading leading-tight">
            Parlons de{" "}
            <span className="text-gradient">votre projet</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Vous avez un projet de transformation, d&apos;intégration ou un besoin de cadrage IT ? Échangeons sur vos enjeux et votre contexte.
          </p>
        </div>
      </section>

      {/* MAIN 2-COLUMN SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right Column: Info Cards */}
          <div className="lg:col-span-5 space-y-6">

            {/* Direct Contact */}
            <div className="bg-arctis-card border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 font-serif-heading">
                Contact
              </h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold mb-1">Email</p>
                    <a
                      href="mailto:info@arctisadvisory.com"
                      className="text-white hover:text-cyan-400 font-bold transition-colors text-xs sm:text-sm"
                    >
                      info@arctisadvisory.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold mb-1">Localisation</p>
                    <p className="text-white font-bold text-xs sm:text-sm">Paris, France</p>
                    <p className="text-slate-400 text-xs mt-0.5">
                      Missions en France et à l&apos;international
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="bg-arctis-card border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 font-serif-heading">
                Comment ça se passe ?
              </h3>
              <div className="space-y-4">
                {[
                  {
                    num: "01",
                    text: "Vous nous envoyez votre demande avec quelques éléments de contexte.",
                  },
                  {
                    num: "02",
                    text: "Nous vous recontactons sous 24h pour comprendre vos enjeux.",
                  },
                  {
                    num: "03",
                    text: "Nous définissons ensemble si et comment nous pouvons vous accompagner.",
                  },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-3">
                    <span className="text-xs font-extrabold text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded shrink-0 mt-0.5">
                      {step.num}
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Confidentiality Note */}
            <div className="bg-cyan-950/30 border border-cyan-500/30 rounded-2xl p-5">
              <p className="text-xs text-slate-300 leading-relaxed">
                <span className="text-cyan-400 font-bold">Confidentialité garantie.</span>{" "}
                Toutes les échanges initiaux sont strictement confidentiels. Aucune information n&apos;est partagée sans votre accord explicite.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
