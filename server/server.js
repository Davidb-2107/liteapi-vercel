const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../client")));

// Function to initialize SDK (lazy initialization for serverless)
function getSDK() {
  const apiKey = process.env.PROD_API_KEY || process.env.SAND_API_KEY;

  if (!apiKey) {
    console.error("❌ No API key found in environment variables");
    console.error("Available env vars:", Object.keys(process.env).filter(k => k.includes('API')));
    throw new Error("API key not configured. Please set SAND_API_KEY or PROD_API_KEY in Vercel environment variables.");
  }

  console.log("✅ API key found, initializing SDK...");
  console.log("Using key:", apiKey.substring(0, 10) + "...");

  try {
    const sdk = require("liteapi-node-sdk")(apiKey);
    console.log("✅ SDK initialized successfully");
    return sdk;
  } catch (error) {
    console.error("❌ Error initializing SDK:", error.message);
    throw error;
  }
}

// Route to serve the main page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

// Route to search for hotels
app.get("/search-hotels", async (req, res) => {
  const { checkin, checkout, adults, city, countryCode } = req.query;

  console.log("🔍 Search request:", { checkin, checkout, adults, city, countryCode });

  try {
    const sdk = getSDK();

    console.log("📡 Fetching hotels from LiteAPI...");
    const response = await sdk.getHotels(countryCode, city);
    const data = await response;

    if (!data || !data.data || data.data.length === 0) {
      console.log("⚠️ No hotels found");
      return res.json({ hotels: { data: [] } });
    }

    console.log(`✅ Found ${data.data.length} hotels`);
    const first50Ids = data.data.slice(0, 5).map((hotel) => hotel.id);

    console.log("💰 Fetching rates for hotels...");
    const result = await sdk.getFullRates(
      checkin,
      checkout,
      "USD",
      "US",
      first50Ids,
      adults
    );

    console.log("✅ Rates fetched successfully");
    res.json({ hotels: result });
  } catch (error) {
    console.error("❌ Error searching for hotels:", error.message);
    console.error("Stack:", error.stack);
    res.status(500).json({
      error: "Failed to search hotels",
      message: error.message,
      details: process.env.NODE_ENV === "development" ? error.stack : undefined
    });
  }
});

// Route to prebook a hotel
app.post("/prebook", async (req, res) => {
  const { prebookId } = req.body;

  console.log("📋 Prebook request for:", prebookId);

  try {
    const sdk = getSDK();
    const result = await sdk.preBook(prebookId);
    console.log("✅ Prebook successful");
    res.json(result);
  } catch (error) {
    console.error("❌ Error prebooking hotel:", error.message);
    res.status(500).json({
      error: "Failed to prebook hotel",
      message: error.message
    });
  }
});

// Route to book a hotel
app.post("/book", async (req, res) => {
  const bookingData = req.body;

  console.log("🎫 Book request:", bookingData);

  try {
    const sdk = getSDK();
    const result = await sdk.book(bookingData);
    console.log("✅ Booking successful");
    res.json(result);
  } catch (error) {
    console.error("❌ Error booking hotel:", error.message);
    res.status(500).json({
      error: "Failed to book hotel",
      message: error.message
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  try {
    const apiKey = process.env.PROD_API_KEY || process.env.SAND_API_KEY;
    const hasApiKey = !!apiKey;

    console.log("🏥 Health check - API Key present:", hasApiKey);

    res.json({
      status: "ok",
      apiKeyConfigured: hasApiKey,
      apiKeyPrefix: hasApiKey ? apiKey.substring(0, 10) + "..." : "none",
      environment: process.env.NODE_ENV || "development",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("❌ Health check failed:", error.message);
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

// For local development
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export for Vercel
module.exports = app;
