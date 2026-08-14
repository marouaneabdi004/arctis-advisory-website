"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Compass, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Shield 
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 relative overflow-hidden pt-16 pb-8">
      {/* Background Subtle Compass Glow */}
      <div className="glow-compass -bottom-40 -left-40 opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800/80 items-center">
          <div className="lg:col-span-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif-heading">
              Transformons la complexité <span className="text-cyan-400 font-light">en trajectoire claire.</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Parlons de votre prochain projet de transformation IT, d&apos;architecture ou de delivery.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link href="/contact" className="btn-primary text-xs py-3 px-6 inline-flex">
              <span>NOUS CONTACTER</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Multi Column Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white font-serif-heading">
                ARCTIS <span className="text-cyan-400 font-light">ADVISORY</span>
              </span>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              ARCTIS Advisory est un cabinet indépendant spécialisé en transformation IT, architecture & intégration et pilotage de programmes digitaux complexes.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://www.linkedin.com/company/arctis-advisory" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/approche" className="hover:text-cyan-400 transition-colors">Notre approche</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-cyan-400 transition-colors">Nos expertises</Link>
              </li>
              <li>
                <Link href="/nos-clients" className="hover:text-cyan-400 transition-colors">Secteurs</Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-cyan-400 transition-colors">À propos</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Capabilities */}
          <div>
            <h3 className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Expertises
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/services#architecture" className="hover:text-cyan-400 transition-colors">Architecture & Intégration</Link>
              </li>
              <li>
                <Link href="/services#transformation" className="hover:text-cyan-400 transition-colors">Transformation IT & Cadrage</Link>
              </li>
              <li>
                <Link href="/services#delivery" className="hover:text-cyan-400 transition-colors">Product & Program Delivery</Link>
              </li>
              <li>
                <Link href="/services#retail" className="hover:text-cyan-400 transition-colors">Omnichannel & Retail Tech</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Contact Quick Info */}
          <div>
            <h3 className="text-white text-xs font-bold tracking-widest uppercase mb-4">
              Contact Direct
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Échangeons sur vos enjeux de transformation IT et d&apos;architecture.
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>info@arctisadvisory.com</span>
              </div>
              <div className="flex items-start gap-2 text-slate-300 pt-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Paris, France</p>
                  <p className="text-[11px] text-slate-400">Missions en France et à l&apos;international</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Statement */}
        <div className="py-6 border-b border-slate-800/60 text-[11px] text-slate-500 leading-relaxed space-y-1">
          <div className="flex items-center gap-2 text-slate-400 font-semibold mb-1">
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span>Cabinet Indépendant</span>
          </div>
          <p>
            ARCTIS Advisory accompagne les entreprises dans leurs projets IT complexes en garantissant une totale indépendance vis-à-vis des éditeurs et intégrateurs, au service exclusif du succès de vos programmes.
          </p>
        </div>

        {/* Bottom copyright & legal */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} ARCTIS Advisory. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-slate-400 transition-colors">Mentions Légales</Link>
            <Link href="/contact" className="hover:text-slate-400 transition-colors">Politique de Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
