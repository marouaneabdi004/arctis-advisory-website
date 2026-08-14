import React from 'react';
import Link from 'next/link';
import { db } from '@/lib/db';
import { Layers, Mail, Home, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  let serviceCount = 0;
  let messageCount = 0;
  let unreadCount = 0;
  let recentMessages: any[] = [];

  try {
    serviceCount = await db.service.count();
    messageCount = await db.contactMessage.count();
    unreadCount = await db.contactMessage.count({ where: { isRead: false } });
    recentMessages = await db.contactMessage.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    });
  } catch (error) {
    // Fallback if database is not active yet
  }

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Tableau de bord Administration</h1>
        <p className="text-slate-400 mt-1">
          Bienvenue dans le centre de contrôle d'Arctis Advisory. Gérez vos contenus et vos prospects en temps réel.
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Services Actifs</p>
              <h3 className="text-3xl font-bold text-white mt-2">{serviceCount}</h3>
            </div>
            <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center text-amber-400">
              <Layers className="w-6 h-6" />
            </div>
          </div>
          <Link
            href="/admin/services"
            className="inline-flex items-center gap-1 text-xs text-amber-400 mt-4 hover:underline font-medium"
          >
            Gérer les services <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Messages de Contact</p>
              <h3 className="text-3xl font-bold text-white mt-2">{messageCount}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-center justify-center text-blue-400">
              <Mail className="w-6 h-6" />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            <span className="text-amber-400 font-semibold">{unreadCount} non lue(s)</span> sur {messageCount} demandes
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Page d'Accueil</p>
              <h3 className="text-lg font-bold text-white mt-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Publiée
              </h3>
            </div>
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400">
              <Home className="w-6 h-6" />
            </div>
          </div>
          <Link
            href="/admin/home"
            className="inline-flex items-center gap-1 text-xs text-amber-400 mt-4 hover:underline font-medium"
          >
            Éditer le contenu <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Recent Contact Messages */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-400" /> Dernières demandes reçues
          </h2>
          <Link href="/admin/messages" className="text-xs text-amber-400 hover:underline font-medium">
            Voir tous les messages →
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <div className="text-center py-10 text-slate-500 text-sm">
            Aucun message reçu pour le moment. Soumettez un test depuis la page Contact !
          </div>
        ) : (
          <div className="space-y-3">
            {recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="p-4 bg-slate-950 border border-slate-800/80 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white text-sm">{msg.name}</span>
                    <span className="text-xs text-slate-400">({msg.email})</span>
                    {!msg.isRead && (
                      <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-[10px] font-bold uppercase">
                        Nouveau
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">{msg.message}</p>
                </div>
                <span className="text-[11px] text-slate-500 shrink-0">
                  {new Date(msg.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
