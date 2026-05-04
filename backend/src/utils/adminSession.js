const crypto = require("crypto");

const SESSION_MAX_AGE_MS = 1000 * 60 * 60 * 8;

function base64UrlEncode(value) {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}

function base64UrlDecode(value) {
  return JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
}

function signPayload(payload, secret) {
  return crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
}

function createAdminSession(secret) {
  const payload = base64UrlEncode({
    role: "admin",
    expiresAt: Date.now() + SESSION_MAX_AGE_MS,
  });
  const signature = signPayload(payload, secret);

  return `${payload}.${signature}`;
}

function verifyAdminSession(token, secret) {
  if (!token || !secret) {
    return false;
  }

  const [payload, signature] = token.split(".");
  if (!payload || !signature) {
    return false;
  }

  const expectedSignature = signPayload(payload, secret);
  const providedSignature = Buffer.from(signature);
  const expectedSignatureBuffer = Buffer.from(expectedSignature);

  if (
    providedSignature.length !== expectedSignatureBuffer.length ||
    !crypto.timingSafeEqual(providedSignature, expectedSignatureBuffer)
  ) {
    return false;
  }

  try {
    const session = base64UrlDecode(payload);
    return session.role === "admin" && session.expiresAt > Date.now();
  } catch (error) {
    return false;
  }
}

module.exports = {
  SESSION_MAX_AGE_MS,
  createAdminSession,
  verifyAdminSession,
};
