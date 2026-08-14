"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Architecture & Intégration",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    // Simulate API request delay
    setTimeout(() => {
      if (!formData.name || !formData.email || !formData.message) {
        setStatus("error");
        setErrorMessage("Veuillez remplir tous les champs obligatoires (*).");
        return;
      }
      setStatus("success");
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "Architecture & Intégration",
      message: "",
    });
    setStatus("idle");
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative">
      <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2 font-serif-heading">
        <span>Parlons de votre projet</span>
      </h3>
      <p className="text-slate-400 text-xs sm:text-sm mb-6">
        Vous avez un projet de transformation, d&apos;intégration ou un besoin de cadrage IT ? Échangeons sur vos enjeux et votre contexte.
      </p>

      {status === "success" ? (
        <div className="bg-slate-950 border border-cyan-500/40 rounded-xl p-6 text-center space-y-4 animate-in fade-in duration-300">
          <div className="w-14 h-14 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center mx-auto border border-cyan-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-1">Message transmis avec succès !</h4>
            <p className="text-sm text-slate-300">
              Merci <span className="font-semibold text-cyan-400">{formData.name}</span>. Nous avons bien reçu votre demande et nous vous recontacterons sous 24h ouvrées.
            </p>
          </div>
          <button
            onClick={handleReset}
            className="btn-secondary text-xs px-4 py-2 mt-2"
          >
            Envoyer un autre message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {status === "error" && (
            <div className="flex items-center gap-2 bg-red-950/40 border border-red-800 text-red-300 p-3 rounded-lg text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-slate-300 mb-1">
                Nom *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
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
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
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
                value={formData.company}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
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
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="service" className="block text-xs font-semibold text-slate-300 mb-1">
              Type de besoin
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="Architecture & Intégration">Architecture & Intégration</option>
              <option value="Transformation IT">Transformation IT</option>
              <option value="Product / Program Delivery">Product / Program Delivery</option>
              <option value="Omnichannel & Retail">Omnichannel & Retail</option>
              <option value="Autre">Autre</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-slate-300 mb-1">
              Décrivez brièvement votre contexte, vos enjeux ou votre projet. *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Décrivez votre contexte, vos enjeux ou vos besoins d'accompagnement..."
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full btn-primary py-3.5 rounded-lg justify-center text-sm font-semibold mt-2"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Envoi en cours...</span>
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
