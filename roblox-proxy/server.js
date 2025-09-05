import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/validate", async (req, res) => {
  const username = req.query.username;
  if (!username) return res.status(400).json({ error: "Username required" });

  try {
    const response = await fetch(
      `https://auth.roblox.com/v1/usernames/validate?request.username=${username}&request.birthday=2000-01-01&request.context=Signup`
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch from Roblox" });
  }
});

app.listen(3000, () => console.log("Proxy running"));
