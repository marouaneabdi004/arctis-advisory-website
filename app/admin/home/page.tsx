import React from 'react';
import { db } from '@/lib/db';
import { updateHomeContentAction } from '@/app/admin/actions';
import { Home, Save, Sparkles } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminHomePage() {
  let homeContent: any = null;

  try {
    homeContent = await db.homeContent.findUnique({ where: { id: 'default' } });
  } catch (error) {
    // Fallback if empty
  }

  const defaultHeroTitle = homeContent?.heroTitle || 'Conseil financier & M&A sur-mesure pour dirigeants et investisseurs';
  const defaultHeroSubtitle =
    homeContent?.heroSubtitle ||
    'Arctis Advisory accompagne les entreprises dans leurs opérations stratégiques d’acquisition, de cession, de levée de fonds et de haut de bilan avec rigueur et confidentialité.';
  const defaultStats =
    homeContent?.statsJson ||
    JSON.stringify(
      [
        { label: 'Volume d’affaires conseillé', value: '1.2B€' },
        { label: 'Transactions réalisées', value: '45+' },
        { label: 'Taux de succès des mandats', value: '98%' },
      ],
      null,
      2
    );

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
          <Home className="w-8 h-8 text-amber-400" /> Éditeur de la Page d'Accueil
        </h1>
        <p className="text-slate-400 mt-1">
          Modifiez le titre principal, les sous-titres et les métriques de performance affichés sur la page d'accueil.
        </p>
      </div>

      {/* Form */}
      <form action={updateHomeContentAction} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Titre Principal (Hero Title)
          </label>
          <input
            type="text"
            name="heroTitle"
            required
            defaultValue={defaultHeroTitle}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-amber-500/60"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Sous-Titre / Paragraphe d'Accroche
          </label>
          <textarea
            name="heroSubtitle"
            required
            rows={4}
            defaultValue={defaultHeroSubtitle}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-amber-500/60"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Chiffres Clés / Métriques (Format JSON)
            </label>
            <span className="text-xs text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Métriques clés dynamiques
            </span>
          </div>
          <textarea
            name="statsJson"
            required
            rows={7}
            defaultValue={defaultStats}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-xs font-mono text-amber-300 focus:outline-none focus:border-amber-500/60"
          />
        </div>

        <button
          type="submit"
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-6 py-3 rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Enregistrer & Publier en Direct
        </button>
      </form>
    </div>
  );
}
