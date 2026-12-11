"use client";

import { useActionState } from "react";
import { handleNewsletterSubscription } from "../lib/newsletter";

export default function Newsletter() {
  const [state, formAction, isSubmitting] = useActionState(
    handleNewsletterSubscription,
    {
      error: undefined,
      message: undefined,
    },
  );

  return (
    <div className="bg-background border-t-2 border-gray-400">
      <section className="max-w-7xl mx-auto py-massive text-center">
        <div className="text-center max-w-4xl mx-auto px-small">
          <h2 className="text-3xl md:text-5xl font-bold text-primary mb-xsmall">
            Restez informé
          </h2>

          <p className="text-lg mb-small">
            Inscrivez-vous à notre newsletter pour recevoir nos dernières
            actualités
          </p>
        </div>

        <form
          action={formAction}
          className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto px-small"
        >
          <input
            type="email"
            name="email"
            required
            placeholder="Votre adresse email"
            disabled={isSubmitting}
            className="flex-1 px-4 py-3 border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-secondary py-xsmall px-large hover:scale-105 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Inscription..." : "S'inscrire"}
          </button>
        </form>
        {/* Affichage optionnel des messages textuels si tu veux les doubler des toasts */}
        {state?.error && (
          <p className="mt-2 text-sm text-red-500">{state.error}</p>
        )}
        {state?.message && (
          <p className="mt-2 text-sm text-green-600">{state.message}</p>
        )}
      </section>
    </div>
  );
}
