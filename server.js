const crypto = require("crypto");
const path = require("path");
const express = require("express");
require("dotenv").config();

const app = express();

const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const SEND_COOLDOWN_MS = 30 * 1000;
const SEND_WINDOW_MS = 60 * 60 * 1000;
const SEND_MAX_PER_WINDOW = 5;
const OTP_SECRET = process.env.OTP_SECRET || "change-this-secret-in-env";

const ALLOWED_CHANNELS = new Set(["sms", "email"]);
const ALLOWED_FLOWS = new Set(["buyer_auth", "private_seller", "agent_register", "agent_login"]);
const FLOW_ALIASES = new Map([
  ["buyer", "buyer_auth"],
  ["buyerauth", "buyer_auth"],
  ["private", "private_seller"],
  ["privateseller", "private_seller"],
  ["agent", "agent_login"],
  ["agentlogin", "agent_login"],
  ["agentregister", "agent_register"],
]);

const otpStore = new Map();
const sendRateStore = new Map();

app.use(express.json({ limit: "200kb" }));
app.use(express.static(__dirname));

app.post("/api/auth/send-otp", async (req, res) => {
  try {
    cleanupExpiredOtpRecords();

    const { channel, flow, phone, email } = req.body || {};
    const normalizedFlow = normalizeFlow(flow);
    if (!ALLOWED_CHANNELS.has(channel)) {
      return res.status(400).json({ error: "ערוץ אימות לא תקין." });
    }
    if (!normalizedFlow) {
      return res.status(400).json({ error: "זרימת אימות לא תקינה." });
    }

    const normalizedTarget = channel === "sms" ? normalizePhone(phone) : normalizeEmail(email);
    if (!normalizedTarget) {
      return res.status(400).json({ error: channel === "sms" ? "מספר טלפון לא תקין." : "כתובת אימייל לא תקינה." });
    }

    const rateKey = `${normalizedFlow}:${channel}:${normalizedTarget}`;
    const rateResult = registerSendAttempt(rateKey);
    if (!rateResult.allowed) {
      return res.status(429).json({ error: rateResult.error });
    }

    const code = generateOtpCode();
    const otpId = crypto.randomUUID();

    try {
      if (channel === "sms") {
        await sendSmsOtp(normalizedTarget, code);
      } else {
        await sendEmailOtp(normalizedTarget, code);
      }
    } catch (error) {
      rollbackSendAttempt(rateKey);
      return res.status(503).json({ error: getProviderErrorMessage(error) });
    }

    otpStore.set(otpId, {
      channel,
      flow: normalizedFlow,
      target: normalizedTarget,
      codeHash: hashOtpCode(code, otpId),
      expiresAt: Date.now() + OTP_TTL_MS,
      attempts: 0,
    });

    return res.status(200).json({
      otpId,
      expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
    });
  } catch (error) {
    return res.status(500).json({ error: "אירעה שגיאה בשרת בזמן שליחת קוד האימות." });
  }
});

app.post("/api/auth/verify-otp", (req, res) => {
  try {
    cleanupExpiredOtpRecords();

    const { otpId, code } = req.body || {};
    if (!otpId || typeof otpId !== "string") {
      return res.status(400).json({ error: "מזהה אימות חסר." });
    }
    if (!/^\d{6}$/.test(String(code || ""))) {
      return res.status(400).json({ error: "קוד אימות חייב להכיל 6 ספרות." });
    }

    const record = otpStore.get(otpId);
    if (!record) {
      return res.status(400).json({ error: "הקוד לא תקין או שפג תוקפו." });
    }

    if (Date.now() > record.expiresAt) {
      otpStore.delete(otpId);
      return res.status(400).json({ error: "תוקף הקוד פג. יש לשלוח קוד חדש." });
    }

    if (record.attempts >= OTP_MAX_ATTEMPTS) {
      otpStore.delete(otpId);
      return res.status(429).json({ error: "בוצעו יותר מדי ניסיונות. יש לשלוח קוד חדש." });
    }

    const isMatch = secureCodeCompare(record.codeHash, hashOtpCode(String(code), otpId));
    if (!isMatch) {
      record.attempts += 1;
      if (record.attempts >= OTP_MAX_ATTEMPTS) {
        otpStore.delete(otpId);
        return res.status(429).json({ error: "בוצעו יותר מדי ניסיונות. יש לשלוח קוד חדש." });
      }
      return res.status(400).json({ error: "קוד האימות שגוי. נסו שוב." });
    }

    otpStore.delete(otpId);
    return res.status(200).json({ verified: true });
  } catch (error) {
    return res.status(500).json({ error: "אירעה שגיאה בשרת בזמן אימות הקוד." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => {
  console.log(`Bcar server is running on http://localhost:${PORT}`);
});

function generateOtpCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function hashOtpCode(code, otpId) {
  return crypto.createHash("sha256").update(`${code}:${otpId}:${OTP_SECRET}`).digest("hex");
}

function secureCodeCompare(a, b) {
  const left = Buffer.from(a, "hex");
  const right = Buffer.from(b, "hex");
  if (left.length !== right.length) {
    return false;
  }
  return crypto.timingSafeEqual(left, right);
}

function cleanupExpiredOtpRecords() {
  const now = Date.now();
  for (const [otpId, record] of otpStore.entries()) {
    if (record.expiresAt <= now) {
      otpStore.delete(otpId);
    }
  }
}

function registerSendAttempt(rateKey) {
  const now = Date.now();
  const rateRecord = sendRateStore.get(rateKey) || {
    windowStartedAt: now,
    count: 0,
    lastSentAt: 0,
  };

  if (now - rateRecord.lastSentAt < SEND_COOLDOWN_MS) {
    const secondsLeft = Math.ceil((SEND_COOLDOWN_MS - (now - rateRecord.lastSentAt)) / 1000);
    return { allowed: false, error: `אפשר לשלוח קוד חדש בעוד ${secondsLeft} שניות.` };
  }

  if (now - rateRecord.windowStartedAt > SEND_WINDOW_MS) {
    rateRecord.windowStartedAt = now;
    rateRecord.count = 0;
  }

  if (rateRecord.count >= SEND_MAX_PER_WINDOW) {
    return { allowed: false, error: "נשלחו יותר מדי קודים. נסו שוב מאוחר יותר." };
  }

  rateRecord.count += 1;
  rateRecord.lastSentAt = now;
  sendRateStore.set(rateKey, rateRecord);
  return { allowed: true };
}

function rollbackSendAttempt(rateKey) {
  const rateRecord = sendRateStore.get(rateKey);
  if (!rateRecord) {
    return;
  }

  rateRecord.count = Math.max(0, rateRecord.count - 1);
  rateRecord.lastSentAt = 0;
  if (rateRecord.count === 0) {
    sendRateStore.delete(rateKey);
    return;
  }
  sendRateStore.set(rateKey, rateRecord);
}

function normalizePhone(value) {
  const raw = String(value || "").trim();
  if (!raw) {
    return "";
  }

  if (raw.startsWith("+")) {
    const digits = raw.slice(1).replace(/\D/g, "");
    return /^\d{8,15}$/.test(digits) ? `+${digits}` : "";
  }

  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("972") && /^\d{11,12}$/.test(digits)) {
    return `+${digits}`;
  }
  if (digits.startsWith("0") && digits.length === 10) {
    return `+972${digits.slice(1)}`;
  }
  if (/^\d{8,15}$/.test(digits)) {
    return `+${digits}`;
  }

  return "";
}

function normalizeEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  if (!email) {
    return "";
  }

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return isValid ? email : "";
}

function normalizeFlow(value) {
  const raw = String(value || "").trim();
  if (!raw) {
    return "";
  }

  if (ALLOWED_FLOWS.has(raw)) {
    return raw;
  }

  const compact = raw.toLowerCase().replace(/[\s-]+/g, "");
  const mapped = FLOW_ALIASES.get(compact);
  return mapped || "";
}

async function sendSmsOtp(phone, code) {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;

  if (!accountSid || !authToken || (!messagingServiceSid && !fromNumber)) {
    throw new Error("שירות SMS לא מוגדר בשרת. יש להגדיר Twilio.");
  }
  if (typeof fetch !== "function") {
    throw new Error("גרסת Node.js חייבת להיות 18 ומעלה לצורך שליחת OTP.");
  }

  const body = new URLSearchParams();
  body.set("To", phone);
  body.set("Body", `קוד האימות שלך ל-Bcar הוא: ${code}. תוקף הקוד: 5 דקות.`);
  if (messagingServiceSid) {
    body.set("MessagingServiceSid", messagingServiceSid);
  } else {
    body.set("From", fromNumber);
  }

  const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!response.ok) {
    const details = await safeReadText(response);
    throw new Error(`Twilio SMS failed: ${details}`);
  }
}

async function sendEmailOtp(email, code) {
  const resendApiKey = process.env.RESEND_API_KEY;
  const resendFromEmail = process.env.RESEND_FROM_EMAIL;

  if (!resendApiKey || !resendFromEmail) {
    throw new Error("שירות מייל לא מוגדר בשרת. יש להגדיר Resend.");
  }
  if (typeof fetch !== "function") {
    throw new Error("גרסת Node.js חייבת להיות 18 ומעלה לצורך שליחת OTP.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: resendFromEmail,
      to: email,
      subject: "Bcar | קוד אימות כניסה",
      text: `קוד האימות שלך הוא ${code}. הקוד תקף ל-5 דקות.`,
    }),
  });

  if (!response.ok) {
    const details = await safeReadText(response);
    throw new Error(`Resend email failed: ${details}`);
  }
}

async function safeReadText(response) {
  try {
    return await response.text();
  } catch (error) {
    return "";
  }
}

function getProviderErrorMessage(error) {
  const message = error instanceof Error ? error.message : "";

  if (message.includes("שירות SMS לא מוגדר")) {
    return "שירות ה-SMS לא מחובר עדיין בשרת. הגדירו את פרטי Twilio ב-.env.";
  }
  if (message.includes("שירות מייל לא מוגדר")) {
    return "שירות המייל לא מחובר עדיין בשרת. הגדירו את פרטי Resend ב-.env.";
  }

  return "לא הצלחנו לשלוח קוד אימות כרגע. נסו שוב בעוד רגע.";
}
