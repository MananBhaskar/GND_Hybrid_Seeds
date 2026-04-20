function adminAuth(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY;
  const providedKey = req.header("x-admin-key");

  if (!configuredKey) {
    return res.status(500).json({
      success: false,
      message: "Admin API key is not configured",
    });
  }

  if (providedKey !== configuredKey) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized admin request",
    });
  }

  next();
}

module.exports = adminAuth;
