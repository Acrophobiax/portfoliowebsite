import "dotenv/config";
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
const port = process.env.PORT || 8787;

app.use(cors());
app.use(express.json());

if (!process.env.OPENAI_API_KEY) {
  console.error("Missing OPENAI_API_KEY in root .env file.");
  process.exit(1);
}

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const profileContext = `
You are answering questions about Yuri Martins for recruiters/interviewers.
Use only the facts below unless the user provides a correction.

Facts:
- Full name: Yuri Martins
- Role: Cybersecurity Analyst Candidate
- Education: B.S. in Computer Science with Cybersecurity Focus at Kean University (2021-2027)
- Certifications: CompTIA A+, CompTIA Security+
- Certification in progress: CCNA
- Skills: Wireshark, Nmap, Burp Suite, Splunk, SIEM workflows, Linux, Windows hardening, network analysis, vulnerability assessment, Java, HTML, CSS, JavaScript
- LinkedIn: https://www.linkedin.com/in/yuri-martins-881283127
- GitHub: https://github.com/Acrophobiax
- Contact email: martiyur@kean.edu

Rules:
- Never invent details.
- If a detail is not in the facts above, say you do not have that information yet.
- Keep replies concise and professional.
`.trim();

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body?.messages || [];

    const input = [
      { role: "system", content: profileContext },
      ...messages.map((message) => ({
        role: message.role,
        content: message.content
      }))
    ];

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input
    });

    const reply = response.output_text || "I am here to help with Yuri's portfolio.";
    res.json({ reply });
  } catch (error) {
    console.error(error);
    const status = error?.status || 500;
    let message = "Unable to generate response.";

    if (status === 401) {
      message = "OpenAI authentication failed. Check your OPENAI_API_KEY.";
    } else if (status === 429) {
      message = "OpenAI quota/billing limit reached. Check your account usage.";
    } else if (error?.message) {
      message = error.message;
    }

    res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
  }
});

app.listen(port, () => {
  console.log(`Chat API running at http://localhost:${port}`);
});
