"use client";

import React, { useActionState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { submitContactForm } from "@/app/contact/actions";

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, null);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative">
      <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2 font-serif-heading">
        <span>Parlons de votre projet</span>
      </h3>
      <p className="text-slate-400 text-xs sm:text-sm mb-6">
        Vous avez un projet M&A, de levée de fonds ou un besoin d&apos;accompagnement financier ? Échangeons sur vos enjeux.
      </p>

      {state?.success ? (
        <div className="bg-slate-950 border border-amber-500/40 rounded-xl p-6 text-center space-y-4 animate-in fade-in duration-300">
          <div className="w-14 h-14 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-1">Message transmis avec succès !</h4>
            <p className="text-sm text-slate-300">{state.message}</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-medium text-xs px-4 py-2 rounded-lg mt-2 transition-all"
          >
            Envoyer une autre demande
          </button>
        </div>
      ) : (
        <form action={formAction} className="space-y-4">
          {state?.error && (
            <div className="flex items-center gap-2 bg-red-950/40 border border-red-800 text-red-300 p-3 rounded-lg text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{state.error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-slate-300 mb-1">
                Nom complet *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Votre nom"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-300 mb-1">
                Email professionnel *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="nom@entreprise.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="company" className="block text-xs font-semibold text-slate-300 mb-1">
                Entreprise
              </label>
              <input
                type="text"
                id="company"
                name="company"
                placeholder="Nom de votre entreprise"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-slate-300 mb-1">
                Téléphone (facultatif)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+33 6 12 34 56 78"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-slate-300 mb-1">
              Décrivez votre projet ou vos enjeux financiers *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Ex: Projet de cession d'entreprise, levée de fonds Serie A, audit financier..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold py-3.5 rounded-lg justify-center text-sm mt-2 flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Transmissions des données...</span>
              </>
            ) : (
              <>
                <span>ENVOYER MA DEMANDE</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
