import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const ALLOWED_SCOPES = new Set([
  "Interactive Website",
  "WebGL / 3D",
  "Design System",
  "Full-Stack App",
  "Motion Audit",
]);

const ALLOWED_PRESET_BUDGETS = new Set([
  "< ₹30K",
  "₹30K – ₹1L",
  "₹1L – ₹3L",
  "₹3L+",
]);

const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map();

export const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

function createHttpError(message, statusCode) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripControlAndNewlines(val) {
  return String(val ?? "")
    .replace(/[\r\n\t\x00-\x1F\x7F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripControlPreserveNewlines(val) {
  return String(val ?? "")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim();
}

function hasUnsafeKey(obj) {
  if (!obj || typeof obj !== "object") return false;
  return (
    Object.prototype.hasOwnProperty.call(obj, "__proto__") ||
    Object.prototype.hasOwnProperty.call(obj, "constructor") ||
    Object.prototype.hasOwnProperty.call(obj, "prototype")
  );
}

function checkRateLimit(clientIp) {
  const now = Date.now();
  const key = clientIp || "unknown";
  const recent = (rateBuckets.get(key) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(key, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  if (rateBuckets.size > 500) {
    for (const [k, list] of rateBuckets.entries()) {
      if (!list.some((ts) => now - ts < RATE_WINDOW_MS)) {
        rateBuckets.delete(k);
      }
    }
  }
  return true;
}

function readSafeJsonBody(req) {
  const declaredLen = Number(req.headers["content-length"] || 0);
  if (declaredLen > MAX_BODY_BYTES) {
    return Promise.reject(createHttpError("Payload too large.", 413));
  }

  if (req.body !== undefined && req.body !== null) {
    try {
      let parsed = req.body;
      if (Buffer.isBuffer(parsed)) {
        if (parsed.length > MAX_BODY_BYTES) {
          return Promise.reject(createHttpError("Payload too large.", 413));
        }
        parsed = JSON.parse(parsed.toString("utf8") || "{}");
      } else if (typeof parsed === "string") {
        if (Buffer.byteLength(parsed, "utf8") > MAX_BODY_BYTES) {
          return Promise.reject(createHttpError("Payload too large.", 413));
        }
        parsed = parsed ? JSON.parse(parsed) : {};
      } else if (
        typeof parsed !== "object" ||
        Buffer.byteLength(JSON.stringify(parsed), "utf8") > MAX_BODY_BYTES
      ) {
        return Promise.reject(createHttpError("Payload too large.", 413));
      }

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || hasUnsafeKey(parsed)) {
        return Promise.reject(createHttpError("Invalid inquiry payload.", 400));
      }
      return Promise.resolve(parsed);
    } catch {
      return Promise.reject(createHttpError("Invalid JSON body.", 400));
    }
  }

  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    let aborted = false;

    req.on("data", (chunk) => {
      if (aborted) return;
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        aborted = true;
        reject(createHttpError("Payload too large.", 413));
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      if (aborted) return;
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        const parsed = raw ? JSON.parse(raw) : {};
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || hasUnsafeKey(parsed)) {
          reject(createHttpError("Invalid inquiry payload.", 400));
          return;
        }
        resolve(parsed);
      } catch {
        reject(createHttpError("Invalid JSON body.", 400));
      }
    });

    req.on("error", () => {
      if (!aborted) reject(createHttpError("Request stream error.", 400));
    });
  });
}

function validateOrigin(req) {
  const origin = req.headers.origin;
  const hosts = [req.headers["x-forwarded-host"], req.headers.host]
    .flatMap((v) => String(v || "").split(","))
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (!origin || hosts.length === 0) return true;
  try {
    return hosts.includes(new URL(origin).host.toLowerCase());
  } catch {
    return false;
  }
}

function getTransporter() {
  const user = (process.env.GMAIL_USER || "").trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  if (!user || !pass) {
    throw createHttpError("Email service is not configured.", 503);
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export async function verifyMailer() {
  const transporter = getTransporter();
  await transporter.verify();
  return true;
}

export async function sendContactEmail(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw createHttpError("Invalid inquiry payload.", 400);
  }

  // Explicit user consent confirmation required
  if (payload.agreedToTerms !== true) {
    throw createHttpError(
      "Please confirm the declaration checkbox to authorize submitting your details.",
      400
    );
  }

  const name = stripControlAndNewlines(payload.name);
  const email = stripControlAndNewlines(payload.email);
  const company = stripControlAndNewlines(payload.company);
  const message = stripControlPreserveNewlines(payload.message);
  const rawScopes = Array.isArray(payload.scopes) ? payload.scopes : [];
  const scopes = rawScopes
    .map((s) => stripControlAndNewlines(s))
    .filter((s) => ALLOWED_SCOPES.has(s));
  const rawBudget = stripControlAndNewlines(payload.budget);

  if (!/^[\p{L}\s.'-]{2,80}$/u.test(name)) {
    throw createHttpError(
      "Name must contain letters only (2–80 characters, no numbers or special symbols).",
      400
    );
  }

  if (
    email.length > 120 ||
    !/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(email)
  ) {
    throw createHttpError("Please enter a valid email address.", 400);
  }

  if (company.length > 100 || /[<>]/.test(company)) {
    throw createHttpError("Please enter a valid company or studio name.", 400);
  }

  let budget = "";
  if (ALLOWED_PRESET_BUDGETS.has(rawBudget)) {
    budget = rawBudget;
  } else {
    const cleanedDigits = rawBudget.replace(/[₹,\s]/g, "");
    if (!/^\d{1,9}$/.test(cleanedDigits) || Number(cleanedDigits) <= 0) {
      throw createHttpError(
        "Estimated budget must be a preset range or a valid positive INR number.",
        400
      );
    }
    budget = `₹${Number(cleanedDigits).toLocaleString("en-IN")}`;
  }

  if (message.length < 10 || message.length > 2000) {
    throw createHttpError(
      "Project details must be between 10 and 2000 characters.",
      400
    );
  }

  const recipient = (process.env.GMAIL_USER || "").trim();
  const transporter = getTransporter();
  const scopeText = scopes.length ? scopes.join(", ") : "Interactive Website";

  const textBody = [
    `New Portfolio Project Inquiry`,
    `================================`,
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company / Studio: ${company}` : null,
    `Scope: ${scopeText}`,
    `Budget (INR): ${budget}`,
    `User Consent Confirmed: Yes`,
    ``,
    `Message:`,
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const htmlBody = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; background:#f6f2e9; color:#151513; padding:32px; border:1px solid #d7d0c3;">
      <p style="margin:0 0 8px; font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:#e24720; font-weight:700;">
        Hiren Studio // New Project Brief
      </p>
      <h2 style="margin:0 0 24px; font-size:24px; line-height:1.2; color:#151513;">
        Inquiry from ${escapeHtml(name)}
      </h2>

      <table style="width:100%; border-collapse:collapse; margin-bottom:24px; font-size:14px;">
        <tr>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3; color:#6c665d; width:140px;">Name</td>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3; font-weight:600;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3; color:#6c665d;">Reply Email</td>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3; font-weight:600;"><a href="mailto:${escapeHtml(email)}" style="color:#e24720;">${escapeHtml(email)}</a></td>
        </tr>
        ${
          company
            ? `<tr>
                <td style="padding:10px 0; border-top:1px solid #d7d0c3; color:#6c665d;">Company / Studio</td>
                <td style="padding:10px 0; border-top:1px solid #d7d0c3;">${escapeHtml(company)}</td>
              </tr>`
            : ""
        }
        <tr>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3; color:#6c665d;">Scope</td>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3;">${escapeHtml(scopeText)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3; color:#6c665d;">Budget (INR)</td>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3;">${escapeHtml(budget)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3; border-bottom:1px solid #d7d0c3; color:#6c665d;">Consent</td>
          <td style="padding:10px 0; border-top:1px solid #d7d0c3; border-bottom:1px solid #d7d0c3;">Voluntarily confirmed by sender</td>
        </tr>
      </table>

      <div style="background:#ece6d8; padding:18px 20px; border-left:3px solid #e24720;">
        <p style="margin:0 0 8px; font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:#6c665d; font-weight:600;">
          Project Details
        </p>
        <p style="margin:0; font-size:15px; line-height:1.6; white-space:pre-wrap; color:#151513;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: `"Hiren Portfolio" <${recipient}>`,
      to: recipient,
      replyTo: email,
      subject: `Portfolio Inquiry: ${name}${company ? ` (${company})` : ""} — ${scopeText}`,
      text: textBody,
      html: htmlBody,
    });
    return { messageId: info.messageId };
  } catch (err) {
    console.error("[contact-mailer] delivery failed:", err?.message || err);
    throw createHttpError(
      "Unable to deliver inquiry right now. Please try again later.",
      502
    );
  }
}

export async function handleContactRequest(req, res) {
  const sendJson = (status, body, extraHeaders = {}) => {
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...SECURITY_HEADERS,
      ...extraHeaders,
    });
    res.end(JSON.stringify(body));
  };

  if (req.method !== "POST") {
    sendJson(405, { ok: false, error: "Method not allowed." }, { Allow: "POST" });
    return;
  }

  if (!validateOrigin(req)) {
    sendJson(403, { ok: false, error: "Forbidden request origin." });
    return;
  }

  const contentType = String(req.headers["content-type"] || "").toLowerCase();
  if (!contentType.includes("application/json")) {
    sendJson(415, { ok: false, error: "Unsupported media type." });
    return;
  }

  const clientIp =
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (!checkRateLimit(clientIp)) {
    sendJson(
      429,
      {
        ok: false,
        error: "Too many inquiry attempts. Please wait a few minutes and try again.",
      },
      { "Retry-After": "600" }
    );
    return;
  }

  try {
    const payload = await readSafeJsonBody(req);
    await sendContactEmail(payload);
    sendJson(200, { ok: true });
  } catch (err) {
    const status = err.statusCode || 500;
    const safeMsg =
      status < 500 || status === 502 || status === 503
        ? err.message
        : "Unable to process your inquiry right now. Please try again later.";
    sendJson(status, { ok: false, error: safeMsg });
  }
}
