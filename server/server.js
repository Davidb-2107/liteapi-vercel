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

// Initialize LiteAPI SDK
let sdk;
try {
  const apiKey = process.env.PROD_API_KEY || process.env.SAND_API_KEY;
  if (apiKey) {
    sdk = require("liteapi-node-sdk")(apiKey);
  } else {
    console.warn("Warning: No API key found. SDK not initialized.");
  }
} catch (error) {
  console.error("Error initializing LiteAPI SDK:", error);
}

// Route to serve the main page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

// Route to search for hotels
app.get("/search-hotels", async (req, res) => {
  const { checkin, checkout, adults, city, countryCode } = req.query;

  try {
    if (!sdk) {
      return res.status(500).json({ error: "SDK not initialized" });
    }

    const response = await sdk.getHotels(countryCode, city);
    const data = await response;
    const first50Ids = data.data.slice(0, 5).map((hotel) => hotel.id);
    const result = await sdk.getFullRates(
      checkin,
      checkout,
      "USD",
      "US",
      first50Ids,
      adults
    );
    res.json({ hotels: result });
  } catch (error) {
    console.error("Error searching for hotels:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Route to prebook a hotel
app.post("/prebook", async (req, res) => {
  const { prebookId } = req.body;

  try {
    if (!sdk) {
      return res.status(500).json({ error: "SDK not initialized" });
    }

    const result = await sdk.preBook(prebookId);
    res.json(result);
  } catch (error) {
    console.error("Error prebooking hotel:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Route to book a hotel
app.post("/book", async (req, res) => {
  const bookingData = req.body;

  try {
    if (!sdk) {
      return res.status(500).json({ error: "SDK not initialized" });
    }

    const result = await sdk.book(bookingData);
    res.json(result);
  } catch (error) {
    console.error("Error booking hotel:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", sdk: !!sdk });
});

// For local development
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export for Vercel
module.exports = app;
