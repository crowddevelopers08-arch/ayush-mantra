import { NextResponse, type NextRequest } from "next/server";

/**
 * Lead intake for the consultation form.
 *
 * Forwards each lead to whichever destinations are configured:
 *   NEXT_PUBLIC_GAS_URL (or GAS_URL)    – Google Apps Script web app (→ Google Sheet)
 *   TELECRM_API_URL + TELECRM_API_KEY  – TeleCRM
 *
 * Responds { success: true } only when at least one destination accepted the lead,
 * so the page never shows "thank you" for a lead that went nowhere. With no
 * destination configured, development logs the lead and succeeds; production fails.
 */

type Lead = {
  formName: string;
  name: string;
  phone: string;
  concern: string;
  location: string;
  source: string;
  pageUrl: string;
  lang: string;
};

const text = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function parse(body: Record<string, unknown>): Lead | string {
  const lead: Lead = {
    // Always present: falls back to the main form's name if a client omits it.
    formName: text(body.formName, 120) || "Book Your Consultation",
    name: text(body.name, 120),
    phone: text(body.phone, 20).replace(/\D/g, ""),
    concern: text(body.concern),
    location: text(body.location),
    source: text(body.source) || "Ayush Mantra landing page",
    pageUrl: text(body.pageUrl, 500),
    lang: text(body.lang, 5),
  };
  if (!lead.name) return "Name is required";
  if (lead.phone.length === 12 && lead.phone.startsWith("91")) lead.phone = lead.phone.slice(2);
  if (!/^[6-9]\d{9}$/.test(lead.phone)) return "Enter a valid 10-digit mobile number";
  return lead;
}

/** Google Sheet columns, in order. Keep in sync with HEADERS in the Apps Script. */
const HEADERS = ["Timestamp", "Form Name", "Source", "Name", "Phone", "Concern", "Location", "Language", "URL"];

async function pushToGAS(lead: Lead, timestamp: string): Promise<boolean | null> {
  const url = process.env.GAS_URL || process.env.NEXT_PUBLIC_GAS_URL;
  if (!url) return null;
  const row = [timestamp, lead.formName, lead.source, lead.name, lead.phone, lead.concern, lead.location, lead.lang, lead.pageUrl];
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ ...lead, timestamp, headers: HEADERS, row }),
    signal: AbortSignal.timeout(15000),
  });
  // Apps Script answers 200 with an HTML error page when the script throws,
  // so trust only an explicit {"result":"success"} reply.
  const reply = await res.text();
  let ok = false;
  try {
    ok = res.ok && JSON.parse(reply).result === "success";
  } catch {}
  if (!ok) console.warn("GAS did not confirm the lead:", res.status, reply.slice(0, 200));
  return ok;
}

async function pushToTeleCRM(lead: Lead): Promise<boolean | null> {
  const url = process.env.TELECRM_API_URL;
  const key = process.env.TELECRM_API_KEY;
  if (!url || !key) return null;
  const note = (label: string, value: string) => ({ type: "SYSTEM_NOTE", text: `${label}: ${value || "Not specified"}` });
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      fields: { phone: `91${lead.phone}`, name: lead.name },
      actions: [note("Form Name", lead.formName), note("Source", lead.source), note("Concern", lead.concern), note("Location", lead.location), note("URL", lead.pageUrl)],
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) console.warn("TeleCRM rejected lead:", res.status);
  return res.ok;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  const lead = parse(body);
  if (typeof lead === "string") return NextResponse.json({ success: false, error: lead }, { status: 400 });

  const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const results = await Promise.allSettled([pushToGAS(lead, timestamp), pushToTeleCRM(lead)]);
  const outcomes = results.map((r) => {
    if (r.status === "rejected") console.warn("Lead destination failed:", r.reason instanceof Error ? r.reason.message : r.reason);
    return r.status === "fulfilled" ? r.value : false;
  });

  const configured = outcomes.some((o) => o !== null);
  const delivered = outcomes.some((o) => o === true);

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      console.error("No lead destination configured (set GAS_URL / NEXT_PUBLIC_GAS_URL or TELECRM_API_URL + TELECRM_API_KEY).");
      return NextResponse.json({ success: false, error: "Lead capture is not configured" }, { status: 503 });
    }
    console.info("[dev] Lead received (no destination configured):", { ...lead, phone: `******${lead.phone.slice(-4)}` });
    return NextResponse.json({ success: true, dev: true });
  }

  if (!delivered) return NextResponse.json({ success: false, error: "Could not save your request" }, { status: 502 });
  return NextResponse.json({ success: true });
}
