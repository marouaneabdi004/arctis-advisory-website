import React from 'react';
import { db } from '@/lib/db';
import { toggleMessageReadAction, deleteMessageAction } from '@/app/admin/actions';
import { Mail, CheckCircle2, Circle, Trash2, Building, Phone, Calendar } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage() {
  let messages: any[] = [];

  try {
    messages = await db.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
  } catch (error) {
    // Fallback if empty
  }

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
          <Mail className="w-8 h-8 text-blue-400" /> Messages & Demandes de Contact
        </h1>
        <p className="text-slate-400 mt-1">
          Consultez et gérez les prospects ayant soumis une demande depuis le formulaire de contact.
        </p>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
            <Mail className="w-12 h-12 mx-auto mb-3 text-slate-600" />
            <p className="text-sm font-medium">Aucun message de contact enregistré pour le moment.</p>
            <p className="text-xs text-slate-600 mt-1">
              Les demandes soumises sur la page /contact apparaîtront automatiquement ici.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`bg-slate-900/80 border rounded-2xl p-6 transition-all ${
                msg.isRead ? 'border-slate-800 opacity-80' : 'border-amber-500/40 shadow-lg shadow-amber-500/5'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-bold text-white">{msg.name}</h3>
                    {!msg.isRead && (
                      <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        Non Lu
                      </span>
                    )}
                  </div>
                  <a href={`mailto:${msg.email}`} className="text-xs text-amber-400 hover:underline mt-0.5 inline-block">
                    {msg.email}
                  </a>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-400">
                  {msg.company && (
                    <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                      <Building className="w-3.5 h-3.5 text-slate-500" /> {msg.company}
                    </span>
                  )}
                  {msg.phone && (
                    <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                      <Phone className="w-3.5 h-3.5 text-slate-500" /> {msg.phone}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(msg.createdAt).toLocaleString('fr-FR')}
                  </span>
                </div>
              </div>

              <div className="text-sm text-slate-200 whitespace-pre-line leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800/60">
                {msg.message}
              </div>

              <div className="flex items-center justify-between mt-4 pt-2">
                <form action={toggleMessageReadAction.bind(null, msg.id, msg.isRead)}>
                  <button
                    type="submit"
                    className="text-xs font-semibold flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                  >
                    {msg.isRead ? (
                      <>
                        <Circle className="w-4 h-4 text-slate-500" /> Marquer comme non lu
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Marquer comme lu
                      </>
                    )}
                  </button>
                </form>

                <form action={deleteMessageAction.bind(null, msg.id)}>
                  <button
                    type="submit"
                    className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Supprimer
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
