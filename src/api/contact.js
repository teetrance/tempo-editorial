import { createHash, randomUUID } from "node:crypto";
import { put } from "@vercel/blob";

const industries = new Set(["Food & Beverage", "Beauty", "Manufacturing", "Retail", "Other"]);
const fields = { name: 120, email: 254, company: 150, message: 2000 };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
const uuidPattern = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;

export default async function contact(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const contentType = req.headers["content-type"]?.split(";")[0];
  const wantsJson = contentType === "application/json";
  const reply = (status, message) => {
    if (wantsJson) return res.status(status).json({ message });
    if (status === 201) return res.redirect(303, "/?contact=sent#contact");
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.status(status).send(message);
  };

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(405, "Use the contact form to send a message.");
  }
  if (req.headers["sec-fetch-site"] === "cross-site" ||
      (req.headers.origin && req.headers.origin !== "https://" + req.headers.host)) {
    return reply(403, "Send your message from the Tempo website.");
  }
  if (!wantsJson && contentType !== "application/x-www-form-urlencoded") {
    return reply(415, "Use the contact form to send a message.");
  }
  if (Number(req.headers["content-length"]) > 16384) {
    return reply(413, "Your message is too long.");
  }

  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return reply(400, "Check the form and try again.");
  }
  if (body.website) return reply(201, "Thanks for reaching out. We received your message.");

  const details = {};
  for (const [field, maxLength] of Object.entries(fields)) {
    const value = body[field] ?? "";
    if (typeof value !== "string" || value.length > maxLength) {
      return reply(400, "Check the form fields and shorten any long entries.");
    }
    details[field] = value.trim();
  }
  if (!details.name || !emailPattern.test(details.email) || !details.company) {
    return reply(400, "Enter your name, a valid email address, and your company.");
  }

  const industry = body.industry ?? "";
  if (industry !== "") {
    if (!industries.has(industry)) return reply(400, "Choose an industry from the list.");
    details.industry = industry;
  }

  const submissionId = typeof body.submissionId === "string" && uuidPattern.test(body.submissionId)
    ? body.submissionId
    : randomUUID();
  const key = createHash("sha256").update(JSON.stringify([submissionId, details])).digest("hex");
  try {
    await put("inquiries/" + key + ".json", JSON.stringify({
      ...details,
      receivedAt: new Date().toISOString(),
    }, null, 2), {
      access: "private",
      contentType: "application/json",
      allowOverwrite: true,
    });
  } catch (error) {
    console.error("Tempo contact submission failed", error.name);
    return reply(503, "Your message couldn’t be saved. Please try again.");
  }

  return reply(201, "Thanks for reaching out. We received your message.");
}
