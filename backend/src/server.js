const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDatabase = require("./config/database");
const adminRoutes = require("./routes/admin");
const inquiryRoutes = require("./routes/inquiries");
const productRoutes = require("./routes/products");
const uploadRoutes = require("./routes/uploads");
const catalogRoutes = require("./routes/catalog");

[
  path.resolve(process.cwd(), ".env"),
  path.join(__dirname, "..", ".env"),
  path.join(__dirname, "..", "..", ".env"),
].forEach((envPath) => {
  dotenv.config({ path: envPath });
});

const app = express();
const port = process.env.PORT || 5000;
// const defaultAllowedOrigins = [
//   "http://localhost:5173",
//   "http://127.0.0.1:5173",
//   "https://localhost:5173",
//   "https://127.0.0.1:5173",
// ];
// const configuredAllowedOrigins = (process.env.CLIENT_URL || "")
//   .split(",")
//   .map((origin) => origin.trim())
//   .filter(Boolean);
// const allowedOrigins = new Set([...defaultAllowedOrigins, ...configuredAllowedOrigins]);
// const allowedOriginPatterns = [
//   /^https:\/\/gnd-hybrid-seeds(?:-[a-z0-9-]+)?\.vercel\.app$/i,
// ];

// const isAllowedOrigin = (origin) =>
//   !origin ||
//   allowedOrigins.has(origin) ||
//   allowedOriginPatterns.some((pattern) => pattern.test(origin));

// app.use(
//   cors({
//     origin(origin, callback) {
//       if (isAllowedOrigin(origin)) {
//         return callback(null, true);
//       }

//       return callback(new Error("Not allowed by CORS"));
//     },
//     credentials: true,
//   })
// );


const defaultAllowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://localhost:5173",
  "https://127.0.0.1:5173",
];

const configuredAllowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowedOrigins = new Set([
  ...defaultAllowedOrigins,
  ...configuredAllowedOrigins,
]);

const allowedOriginPatterns = [
  /^https:\/\/gnd-hybrid-seeds(?:-[a-z0-9-]+)?\.vercel\.app$/i,
];

const isAllowedOrigin = (origin) =>
  !origin ||
  allowedOrigins.has(origin) ||
  allowedOriginPatterns.some((pattern) => pattern.test(origin));

app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) {
        return callback(null, true);
      }

      console.log("Blocked CORS origin:", origin);

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);


app.use(express.json({ limit: "110mb" }));
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.get("/api", (req, res) => {
  res.json({
    success: true,
    message: "GND Seeds API is running",
    endpoints: {
      health: "/api/health",
      products: "/api/products",
      catalog: "/api/catalog",
      inquiries: "/api/inquiries",
      admin: "/api/admin",
      uploads: "/api/uploads",
    },
  });
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "GND Seeds API is running" });
});

app.use("/api/admin", adminRoutes);
app.use("/admin", adminRoutes);

app.use(async (req, res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    next(error);
  }
});

app.use("/api/inquiries", inquiryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/catalog", catalogRoutes);

app.use("/inquiries", inquiryRoutes);
app.use("/products", productRoutes);
app.use("/uploads", uploadRoutes);
app.use("/catalog", catalogRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((error, req, res, next) => {
  console.error(error);

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      message: "Uploaded file is too large. Catalog PDFs must be 75MB or smaller.",
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: Object.values(error.errors)[0].message,
    });
  }

  res.status(500).json({
    success: false,
    message: "Something went wrong on the server",
  });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`GND Seeds API running on port ${port}`);
  });

  connectDatabase().catch((error) => {
    console.error("Database connection failed:", error.message);
  });
}

module.exports = app;
