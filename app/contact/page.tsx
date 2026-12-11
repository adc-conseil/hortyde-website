"use client";

import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

import toast, { Toaster } from "react-hot-toast";
import { useActionState, useRef, useEffect } from "react";
import { sendMail, State } from "../lib/actions";
import Newsletter from "../ui/newsletter";

const contactInfo = [
  {
    icon: MapPin,
    title: "Adresse",
    content:
      "Abidjan, Cocody, Angré 9ème tranche, derrière l’immeuble CGK, 28 BP 918 Abidjan 28",
    link: null,
  },
  {
    icon: Phone,
    title: "Téléphone",
    content: "+225 27 22 59 68 34",
    link: "tel:+2252722596834",
  },
  {
    icon: Phone,
    title: "Téléphone",
    content: "+225 21 50 00 06 83",
    link: "tel:+2252150000683",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info.hortyde@was-groups.com",
    link: "mailto:info.hortyde@was-groups.com",
  },
  {
    icon: Clock,
    title: "Horaires",
    content: "Lun - Ven : 9h00 - 17h30",
    link: null,
  },
];

const subjects = [
  "Demande d'information",
  "Projet immobilier",
  "Services hôteliers",
  "Tourisme",
  "Partenariat",
  "Autre",
];

const initialState: State = {
  errors: {},
  message: "",
};

export default function Contact() {
  const [state, formAction, isSubmitting] = useActionState(
    sendMail,
    initialState,
  );

  const formRef = useRef<HTMLFormElement>(null);

  // Gestion des notifications
  useEffect(() => {
    if (!state.message) return;

    const hasErrors = state.errors && Object.keys(state.errors).length > 0;

    if (hasErrors) {
      toast.error(state.message);
      return;
    }
    if (state.message.startsWith("Message envoyé")) {
      toast.success(state.message);
      formRef.current?.reset();
    } else {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <div>
      <div className="bg-primary border border-t-gray-500">
        <section className="mx-auto max-w-7xl px-small py-large md:py-massive">
          <span className="text-xs uppercase text-secondary">Contact</span>
          <h1 className="mt-xsmall max-w-4xl text-5xl text-white! md:text-7xl">
            Contactez-nous
          </h1>
          <p className="mt-small max-w-2xl text-lg text-white">
            Notre équipe est à votre disposition pour répondre à toutes vos
            questions
          </p>
        </section>
      </div>

      <Toaster position="top-right" reverseOrder={false} />

      <section className="max-w-7xl mx-auto py-massive">
        <div className="grid lg:grid-cols-3 gap-medium">
          {/* Informations de contact */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl  text-primary mb-6">Nos coordonnées</h2>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div
                  key={`${item.content}-${index}`}
                  className="flex items-start gap-xsmall"
                >
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-secondary" />
                  </div>

                  <div>
                    <h3 className="text-primary mb-1">{item.title}</h3>

                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-muted hover:text-secondary transition-colors"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-muted">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="lg:col-span-2">
            <section className="bg-gray-50 p-small">
              <h2 className="text-2xl text-primary mb-2">
                Envoyez-nous un message
              </h2>

              <p className="text-muted-foreground mb-8">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans
                les plus brefs délais.
              </p>

              <form
                ref={formRef}
                action={formAction}
                className="space-y-6 text-primary"
              >
                {/* Nom et Email */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nom complet *
                    </label>

                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Votre nom"
                    />

                    {state.errors?.name?.map((error, index) => (
                      <p key={index} className="mt-2 text-sm text-red-500">
                        {error}
                      </p>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email *
                    </label>

                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="votre@email.com"
                    />

                    {state.errors?.email?.map((error, index) => (
                      <p key={index} className="mt-2 text-sm text-red-500">
                        {error}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Téléphone et Entreprise */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Téléphone
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="+225 XX XX XX XX XX"
                    />

                    {state.errors?.phone?.map((error, index) => (
                      <p key={index} className="mt-2 text-sm text-red-500">
                        {error}
                      </p>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Entreprise
                    </label>

                    <input
                      type="text"
                      name="company"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Nom de votre entreprise"
                    />

                    {state.errors?.company?.map((error, index) => (
                      <p key={index} className="mt-2 text-sm text-red-500">
                        {error}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Sujet */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Sujet *
                  </label>

                  <select
                    name="subject"
                    required
                    defaultValue=""
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  >
                    <option value="" disabled>
                      Sélectionnez un sujet
                    </option>

                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>

                  {state.errors?.subject?.map((error, index) => (
                    <p key={index} className="mt-2 text-sm text-red-500">
                      {error}
                    </p>
                  ))}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message *
                  </label>

                  <textarea
                    name="content"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background 
                    focus:outline-none focus:ring-2 focus:ring-primary/20  transition-colors"
                    placeholder="Décrivez votre projet ou votre demande..."
                  />

                  {state.errors?.content?.map((error, index) => (
                    <p key={index} className="mt-2 text-sm text-red-500">
                      {error}
                    </p>
                  ))}
                </div>

                {/* Bouton d'envoi */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-small bg-secondary disabled:opacity-50 text-black
                  disabled:cursor-not-allowed cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span
                        className="w-5 h-5 border-2 border-primary/30 
                      border-t-primary rounded-full animate-spin"
                      />
                      Envoi en cours...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" />
                      Envoyer le message
                    </span>
                  )}
                </button>
              </form>
            </section>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
