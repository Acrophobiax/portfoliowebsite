import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navItems = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "resume", label: "Resume" },
  { key: "contact", label: "Contact" }
];

const profileImageSrc = "/profile-placeholder.svg";
const resumeFilePath = "/resume.pdf";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yuri-martins-881283127", Icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/Acrophobiax", Icon: FaGithub },];

const sectionTitles = {
  home: "Home",
  about: "About",
  education: "Education",
  skills: "Skills",
  resume: "Resume",
  contact: "Contact"
};

function App() {
  const [activePage, setActivePage] = useState("home");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi, I am Yuri's AI assistant. Recruiters and interviewers can ask about skills, projects, and experience."
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || isLoading) {
      return;
    }

    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages })
      });

      const responseText = await response.text();
      let data = null;

      try {
        data = responseText ? JSON.parse(responseText) : null;
      } catch {
        data = null;
      }

      if (!response.ok) {
        throw new Error(data?.error || responseText || "Chat request failed.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data?.reply || "I am here to help with Yuri's portfolio." }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: error?.message || "I had trouble reaching the AI service. Please try again shortly."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function renderActiveSection() {
    if (activePage === "about") {
      return (
        <div className="sectionBody">
          <p>
            I am an early-career cybersecurity analyst candidate focused on protecting enterprise
            systems through practical defense strategies. My interests include network monitoring,
            incident response, and secure infrastructure design.
          </p>
          <p>
            I value clear documentation, reliable processes, and collaboration across technical and
            non-technical teams.
          </p>
        </div>
      );
    }

    if (activePage === "education") {
      return (
        <div className="sectionBody educationList">
          <article className="entryCard">
            <h3>B.S. in Computer Science with Cybersecurity Focus</h3>
            <p className="entryMeta">Kean University • 2021 - 2027</p>
            <p>Relevant coursework: Network Security, Digital Forensics, Ethical Hacking, Risk Management.</p>
          </article>
          <article className="entryCard">
            <h3>Certifications</h3>
            <p className="entryMeta">CompTIA A+, CompTIA Security+.</p>
            <p>Certifications in progress: CCNA</p>
          </article>
        </div>
      );
    }

    if (activePage === "skills") {
      return (
        <div className="sectionBody skillsGrid">
          <article className="entryCard">
            <h3>Security Tools</h3>
            <p>Wireshark, Nmap, Burp Suite, Splunk, SIEM workflows</p>
          </article>
          <article className="entryCard">
            <h3>Technical Skills</h3>
            <p>Linux, Windows hardening, network analysis, vulnerability assessment</p>
          </article>
          <article className="entryCard">
            <h3>Programming</h3>
            <p>Java, HTML, CSS, JavaScript</p>
          </article>
          <article className="entryCard">
            <h3>Professional Skills</h3>
            <p>Incident reporting, documentation, communication, teamwork</p>
          </article>
        </div>
      );
    }

    if (activePage === "resume") {
      return (
        <div className="sectionBody">
          <p>
            Your resume download is wired to `/resume.pdf`. Replace that file in the `public` folder
            anytime to update the latest version.
          </p>
          <div className="resumeActions">
            <a className="cvButton" href={resumeFilePath} download>
              Download Resume
            </a>
            <a className="textLink" href="https://www.linkedin.com/in/yuri-martins-881283127" target="_blank" rel="noreferrer">
              View LinkedIn Profile
            </a>
          </div>
        </div>
      );
    }

    if (activePage === "contact") {
      return (
        <div className="sectionBody">
          <p>Recruiters and interviewers can reach me through any of the channels below.</p>
          <ul className="contactList">
            <li>
              LinkedIn: <a className="textLink" href="https://www.linkedin.com/in/yuri-martins-881283127" target="_blank" rel="noreferrer">linkedin.com/in/yuri-martins-881283127</a>
            </li>
            <li>
              GitHub: <a className="textLink" href="https://github.com/Acrophobiax" target="_blank" rel="noreferrer">github.com/Acrophobiax</a>
            </li>
            <li>Email: martiyur@kean.edu</li>
          </ul>
        </div>
      );
    }

    return (
      <div className="sectionBody">
        <p>Select a tab above to review my profile sections, or use the assistant below.</p>
        <div className="chatbot">
          <div className="messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.role}`}>
                <span>{message.role === "assistant" ? "AI" : "You"}</span>
                <p>{message.content}</p>
              </div>
            ))}
            {isLoading && <p className="typing">AI is thinking...</p>}
            <div ref={messagesEndRef} />
          </div>

          <form className="chatForm" onSubmit={sendMessage}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about Yuri's work..."
              aria-label="Type a message"
            />
            <button type="submit" disabled={isLoading}>Send</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="site">
      <main className="heroShell">
        <header className="topBar">
          <button className="brand brandButton" type="button" onClick={() => setActivePage("home")}>
            Yuri<span>.</span>
          </button>

          <nav className="navLinks" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                className={activePage === item.key ? "active" : ""}
                onClick={() => setActivePage(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button className="hireBtn" type="button" onClick={() => setActivePage("contact")}>
            Open to Roles
          </button>
        </header>

        <section className="heroPanel">
          <div className="introText">
            <p className="role">Cybersecurity Analyst Candidate</p>
            <h1>
              Hello I&apos;m <span>Yuri Martins</span>
            </h1>
            <p className="summary">
              I am a cybersecurity-focused candidate with hands-on experience in network defense,
              threat analysis, and secure system design. This portfolio is built for recruiters and
              interviewers to quickly review my skills, projects, and technical background.
            </p>

            <div className="actions">
              <a className="cvButton" href={resumeFilePath} download>
                Download Resume
              </a>
              <div className="socialDots" aria-label="Social links">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <Icon aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="avatarZone">
            <div className="avatarRing" aria-hidden="true" />
            <div className="avatarOuter">
              <img className="avatarPhoto" src={profileImageSrc} alt="Yuri profile placeholder" />
            </div>
          </div>
        </section>
      </main>

      <section className="contentSection">
        <h2>{sectionTitles[activePage]}</h2>
        {renderActiveSection()}
      </section>
    </div>
  );
}

export default App;





