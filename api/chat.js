import OpenAI from "openai";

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

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: "OPENAI_API_KEY is not configured in Vercel environment variables." });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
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
    return res.status(200).json({ reply });
  } catch (error) {
    const status = error?.status || 500;
    let message = "Unable to generate response.";

    if (status === 401) {
      message = "OpenAI authentication failed. Check your OPENAI_API_KEY.";
    } else if (status === 429) {
      message = "OpenAI quota/billing limit reached. Check your account usage.";
    } else if (error?.message) {
      message = error.message;
    }

    return res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
  }
}
