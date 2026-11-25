import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "La requête est invalide." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ message: "Les informations du formulaire sont invalides." }, { status: 400 });
  }

  const form = payload as Record<string, unknown>;
  if (typeof form.website === "string" && form.website.length > 0) {
    return NextResponse.json({ message: "Votre message n'a pas pu être envoyé." }, { status: 400 });
  }

  const { name, email, subject, message } = form;
  if (
    typeof name !== "string" || name.trim().length < 2 || name.length > 100 ||
    typeof email !== "string" || email.length > 254 || !emailPattern.test(email) ||
    typeof subject !== "string" || subject.trim().length < 3 || subject.length > 150 ||
    typeof message !== "string" || message.trim().length < 10 || message.length > 5000
  ) {
    return NextResponse.json({ message: "Vérifiez les champs et réessayez." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Contact form is not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return NextResponse.json(
      { message: "Le formulaire n'est pas encore configuré. Contactez-moi directement par email." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Portfolio — ${subject.trim()}`,
    text: `Nom : ${name.trim()}\nEmail : ${email.trim()}\n\n${message.trim()}`,
  });

  if (error) {
    console.error("Resend could not deliver a portfolio contact message.", error);
    return NextResponse.json({ message: "L'envoi a échoué. Réessayez un peu plus tard." }, { status: 502 });
  }

  return NextResponse.json({ message: "Message envoyé." }, { status: 200 });
}
