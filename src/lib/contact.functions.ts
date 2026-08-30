import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(10).max(2000),
  website: z.string().max(0).optional(),
});

export async function sendContactMessage(input: unknown) {
  const data = schema.parse(input);
  const webhook = import.meta.env.VITE_N8N_WEBHOOK_URL ?? "https://aditya015353.app.n8n.cloud/webhook/contact";
  const recipientEmail = import.meta.env.VITE_CONTACT_RECIPIENT_EMAIL ?? "hello@adityasharma.dev";

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      ...data,
      recipientEmail,
      replyTo: data.email,
      source: "portfolio",
      receivedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    console.error(`n8n webhook failed [${res.status}]: ${body}`);
    throw new Error("Message could not be delivered right now.");
  }
  return { delivered: true as const };
}
