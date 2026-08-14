import React from 'react';
import { db } from '@/lib/db';
import { createOrUpdateServiceAction, deleteServiceAction } from '@/app/admin/actions';
import { Layers, Plus, Trash2, CheckCircle, XCircle } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminServicesPage() {
  let services: any[] = [];

  try {
    services = await db.service.findMany({
      orderBy: { order: 'asc' },
    });
  } catch (error) {
    // Fallback if DB is empty
  }

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
          <Layers className="w-8 h-8 text-amber-400" /> Services & Offres d'Accompagnement
        </h1>
        <p className="text-slate-400 mt-1">
          Ajoutez, éditez ou réorganisez les services d'Arctis Advisory affichés sur le site.
        </p>
      </div>

      {/* Add / Edit Service Form */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-amber-400" /> Ajouter ou Modifier un Service
        </h2>

        <form action={createOrUpdateServiceAction} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Titre du Service
              </label>
              <input
                type="text"
                name="title"
                required
                placeholder="ex: Fusion & Acquisition (M&A)"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-amber-500/60"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                URL / Slug (Identifiant)
              </label>
              <input
                type="text"
                name="slug"
                required
                placeholder="ex: fusion-acquisition"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-amber-500/60"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Description Synthétique
            </label>
            <textarea
              name="description"
              required
              rows={3}
              placeholder="Description complète de la prestation d'accompagnement stratégique..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-amber-500/60"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Fonctionnalités & Points Clés (1 par ligne)
            </label>
            <textarea
              name="features"
              required
              rows={4}
              placeholder="Conseil à l'achat et à la vente&#10;Évaluation d'entreprise&#10;Négociation de protocoles d'accord"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-amber-500/60"
            />
          </div>

          <div className="flex items-center gap-6 pt-2">
            <div className="flex items-center gap-2">
              <input
                type="number"
                name="order"
                defaultValue="1"
                className="w-20 bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-sm text-white"
              />
              <span className="text-xs text-slate-400">Ordre d'affichage</span>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="active" defaultChecked className="w-4 h-4 accent-amber-500" />
              <span className="text-xs font-medium text-slate-300">Actif sur le site public</span>
            </label>
          </div>

          <button
            type="submit"
            className="mt-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-6 py-2.5 rounded-xl text-sm transition-all"
          >
            Enregistrer le Service
          </button>
        </form>
      </div>

      {/* Services List Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white mb-4">Liste des Services enregistrés dans PostgreSQL</h2>

        {services.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm">
            Aucun service personnalisé enregistré en base PostgreSQL. Utilisez le formulaire ci-dessus pour ajouter votre premier service.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Ordre</th>
                  <th className="py-3 px-4">Titre</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {services.map((svc) => (
                  <tr key={svc.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-amber-400">#{svc.order}</td>
                    <td className="py-3.5 px-4 font-semibold text-white">{svc.title}</td>
                    <td className="py-3.5 px-4 text-slate-400 font-mono text-xs">/{svc.slug}</td>
                    <td className="py-3.5 px-4">
                      {svc.active ? (
                        <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-semibold">
                          <CheckCircle className="w-3.5 h-3.5" /> Actif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-500 text-xs font-semibold">
                          <XCircle className="w-3.5 h-3.5" /> Masqué
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <form action={deleteServiceAction.bind(null, svc.id)} className="inline-block">
                        <button
                          type="submit"
                          className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded-lg transition-all"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
