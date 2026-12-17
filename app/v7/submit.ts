// Both forms go through here. NEXT_PUBLIC_INTEREST_ENDPOINT is any URL that accepts a JSON POST (form service, CRM, own API).
// Without it, the visitor's mail app opens with the message to the secretariat filled in.
export const EMAIL = "secretariat@nathealth.co.in";
const ENDPOINT = process.env.NEXT_PUBLIC_INTEREST_ENDPOINT;
export type FormState = "idle" | "sending" | "sent" | "mail" | "error";

export async function submit(subject: string, data: Record<string, string>): Promise<FormState> {
  if (!ENDPOINT) {
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return "mail";
  }
  try {
    const r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ subject, ...data }) });
    return r.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}
