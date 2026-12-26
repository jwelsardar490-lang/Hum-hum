const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const ACCESS_KEY = process.env.ACCESS_KEY;

app.use(express.json({limit:"10kb"}));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/verify", (req, res) => {
  const key = String(req.body?.key || "");
  if (!ACCESS_KEY) return res.status(503).json({ok:false, message:"Server access key is not configured. Set ACCESS_KEY in Render environment variables."});
  if (key !== ACCESS_KEY) return res.status(401).json({ok:false, message:"Invalid access key"});
  return res.json({ok:true, message:"Access verified"});
});

app.get("/health", (_req,res) => res.json({ok:true, app:"SNIPER BOT"}));
app.get("*", (_req,res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`SNIPER BOT listening on ${PORT}`));