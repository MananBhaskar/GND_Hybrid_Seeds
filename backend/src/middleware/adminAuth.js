const { verifyAdminSession } = require("../utils/adminSession");

function getCookie(req, name) {
  const cookies = req.headers.cookie || "";
  const match = cookies
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${name}=`));

  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : "";
}

function adminAuth(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY;
  const bearerToken = req.header("authorization")?.replace(/^Bearer\s+/i, "");
  const cookieToken = getCookie(req, "adminSession");
  const sessionToken = bearerToken || req.header("x-admin-token") || cookieToken;

  if (!configuredKey) {
    return res.status(500).json({
      success: false,
      message: "Admin API key is not configured",
    });
  }

  if (!verifyAdminSession(sessionToken, configuredKey)) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized admin request",
    });
  }

  next();
}

module.exports = adminAuth;
