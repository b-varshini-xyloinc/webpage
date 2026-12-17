const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const app = express();
const port = process.env.PORT || 5000;
const dataDirectory = path.join(__dirname, "data");

app.use(express.json({ limit: "10kb" }));

app.get("/api/solutions", async (req, res, next) => {
  try {
    const filePath = path.join(dataDirectory, "solutions.json");
    const solutions = JSON.parse(await fs.readFile(filePath, "utf8"));
    res.json(solutions);
  } catch (error) {
    next(error);
  }
});

app.post("/api/leads", async (req, res, next) => {
  try {
    const {
      name,
      email,
      company = "",
      industry = "",
      interestedIn = "",
      message = ""
    } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({ error: "Enter a name and valid email address." });
    }

    const filePath = path.join(dataDirectory, "leads.json");

    let leads = [];

    try {
      leads = JSON.parse(await fs.readFile(filePath, "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }
    const lead = {
      id: randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: typeof company === "string" ? company.trim() : "",
      industry: typeof industry === "string" ? industry.trim() : "",
      interestedIn: typeof interestedIn === "string" ? interestedIn.trim() : "",
      message: typeof message === "string" ? message.trim() : "",
      status: "new",
      createdAt: new Date().toISOString()
    };

    leads.push(lead);
    await fs.writeFile(filePath, JSON.stringify(leads, null, 2));
    res.status(201).json({ message: "Thanks! We’ll be in touch." });
  } catch (error) {
    next(error);
  }
});
app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found" });
});

app.use(express.static(path.join(__dirname, "../dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../dist/index.html"));
});
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong on the server." });
});
app.listen(port, "0.0.0.0", () => {
  console.log(`API server listening on port ${port}`);
});
