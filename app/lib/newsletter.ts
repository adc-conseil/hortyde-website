"use server";

import nodemailer from "nodemailer";
import { z } from "zod";
import { appendSubscriberToCSV } from "./subscribers";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "newsletter_was.csv");

// Schéma de validation Zod pour s'assurer que l'e-mail est valide
const newsletterSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
});

export type NewsletterState = {
  error?: string;
  message?: string;
};

export async function handleNewsletterSubscription(
  prevState: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const emailInput = formData.get("email");

  // 1. Validation de l'e-mail avec Zod
  const validation = newsletterSchema.safeParse({ email: emailInput });

  if (!validation.success) {
    return {
      error:
        validation.error.flatten().fieldErrors.email?.[0] || "E-mail invalide.",
    };
  }

  const email = validation.data.email;

  try {
    // 2. Enregistrement dans le fichier CSV
    const isSaved = await appendSubscriberToCSV(email);

    if (!isSaved) {
      return {
        error: "Cette adresse e-mail est déjà inscrite à notre newsletter.",
      };
    }

    // 3. Configuration de Nodemailer (identique à ton code de contact)
    const transporter = nodemailer.createTransport({
      host: "mail.was-groups.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 4. Envoi de l'e-mail de confirmation au visiteur
    await transporter.sendMail({
      from: `"HORTYDE SITE WEB" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Bienvenue à la newsletter HORTYDE",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #081c22; border-bottom: 3px solid #081c22; padding-bottom: 10px;">
            Merci pour votre inscription !
          </h2>
          <p>Bonjour,</p>
          <p>Vous êtes désormais abonné(e) à la newsletter <strong>HORTYDE</strong> avec l'adresse : <strong>${email}</strong>.</p>
          <p>Vous recevrez nos prochaines actualités et informations directement dans votre boîte mail.</p>
          <br/>
          <p style="font-size: 0.9em; color: #666;">L'équipe WAS Groups</p>
        </div>
      `,
    });

    // 5. Envoi d'une notification interne pour toi (sur info.was@was-groups.com)
    await transporter.sendMail({
      from: `"Système Site Web" <${process.env.SMTP_USER}>`,
      to: "info.hortyde@was-groups.com,dg@was-groups.com, rmarketing@was-groups.com, dcm@was-groups.com",
      subject: `Nouvel abonné à la newsletter ! (${email})`,
      html: `
        <p>Un nouvel utilisateur vient de s'inscrire à la newsletter : <strong>${email}</strong></p>
        <p>Date : ${new Date().toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" })}</p>
        <p><em>Le fichier CSV mis à jour est joint à cet e-mail.</em></p>
      `,
      attachments: [
        {
          filename: "newsletter_was.csv",
          path: FILE_PATH, // Le chemin absolu vers votre fichier CSV sur le serveur
        },
      ],
    });

    return {
      message: "Merci ! Votre inscription a bien été prise en compte.",
    };
  } catch (err) {
    console.error("NEWSLETTER ERROR:", err);
    return {
      error: "Une erreur technique est survenue. Merci de réessayer plus tard.",
    };
  }
}
