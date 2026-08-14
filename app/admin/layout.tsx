import React from 'react';
import Link from 'next/link';
import { getAdminSession } from '@/lib/auth';
import { logoutAction } from '@/app/admin/actions';
import { LayoutDashboard, Home, Layers, Mail, LogOut, ExternalLink, ShieldCheck } from 'lucide-react';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();

  // If on login page or no session, render children without sidebar frame
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo & Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center text-amber-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-white tracking-tight block text-sm">Arctis Advisory</span>
                <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider">Back-Office</span>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="p-4 space-y-1">
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800/60 rounded-xl transition-all"
            >
              <LayoutDashboard className="w-4 h-4 text-amber-500/80" />
              Vue d'ensemble
            </Link>

            <Link
              href="/admin/home"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800/60 rounded-xl transition-all"
            >
              <Home className="w-4 h-4 text-amber-500/80" />
              Page d'accueil
            </Link>

            <Link
              href="/admin/services"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800/60 rounded-xl transition-all"
            >
              <Layers className="w-4 h-4 text-amber-500/80" />
              Services & Offres
            </Link>

            <Link
              href="/admin/messages"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800/60 rounded-xl transition-all"
            >
              <Mail className="w-4 h-4 text-amber-500/80" />
              Messages Reçus
            </Link>
          </nav>
        </div>

        {/* Footer & User Session */}
        <div className="p-4 border-t border-slate-800 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between w-full px-4 py-2.5 text-xs text-slate-400 hover:text-white bg-slate-950/60 border border-slate-800 rounded-xl transition-all"
          >
            <span>Voir le site en direct</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <div className="px-4 py-2 text-xs">
            <span className="text-slate-500 block">Connecté en tant que</span>
            <span className="text-slate-200 font-medium truncate block">{session.email}</span>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-500/10 border border-red-500/20 rounded-xl transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              Se déconnecter
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">{children}</main>
    </div>
  );
}
