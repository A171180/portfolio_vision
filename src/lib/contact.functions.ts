import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(10).max(2000),
});

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    const webhook = process.env["N8N_WEBHOOK_URL"] ?? "https://aditya015353.app.n8n.cloud/webhook/contact";
    const recipientEmail = process.env["CONTACT_RECIPIENT_EMAIL"] ?? "hello@adityasharma.dev";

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
  });
