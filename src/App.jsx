import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { BsStars } from "react-icons/bs";

const navItems = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "resume", label: "Resume" },
  { key: "contact", label: "Contact" }
];

const profileImageSrc = "/headshot.JPEG";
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

const sectionDescriptions = {
  home: "Quick overview of strengths, current focus, and role readiness.",
  about: "Professional profile, focus areas, and approach to security work.",
  education: "Degree path, coursework, and active certifications.",
  skills: "Tools, technical capabilities, and team-ready strengths.",
  resume: "Latest resume and direct link to full professional profile.",
  contact: "Preferred channels for interview and recruiting outreach."
};

function App() {
  const [activePage, setActivePage] = useState("home");
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [showAssistantHint, setShowAssistantHint] = useState(true);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi, I am Yuri's AI assistant. Recruiters and interviewers can ask about skills, coursework, certifications, and hands-on sandbox practice."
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

  function renderAssistantChat() {
    return (
      <div className="chatbot">
        <div className="messages" aria-live="polite">
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.role}`}>
              <span className="messageRole">{message.role === "assistant" ? "AI" : "You"}</span>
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
    );
  }

  function toggleAssistant() {
    setIsAssistantOpen((prev) => {
      const next = !prev;
      if (next) {
        setShowAssistantHint(false);
      }
      return next;
    });
  }

  function renderActiveSection() {
    if (activePage === "home") {
      return (
        <div className="sectionBody homeHighlights">
          <article className="entryCard">
            <h3>Security Focus</h3>
            <p>Network defense, monitoring, and practical hardening strategies for enterprise environments.</p>
          </article>
          <article className="entryCard">
            <h3>Current Goal</h3>
            <p>Seeking cybersecurity analyst opportunities where I can contribute immediately and keep growing fast.</p>
          </article>
          <article className="entryCard">
            <h3>Interview Ready</h3>
            <p>Use the AI assistant for quick recruiter Q&A on skills, coursework, certification progress, and hands-on practice.</p>
          </article>
        </div>
      );
    }

    if (activePage === "about") {
      return (
        <div className="sectionBody">
          <p>
            I am an early-career cybersecurity candidate focused on becoming a blue team professional,
            such as a SOC analyst, with strong interest in growing into purple team responsibilities.
          </p>
          <p>
            I am building practical defensive skills through labs and sandbox environments while
            strengthening core fundamentals in systems, networking, and secure operations.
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
            <p>
              Relevant coursework completed: Microcomputer Applications, Foundations of Computer
              Science, IT Foundations, Computer Programming, Computer Systems, Digital Circuits and
              Systems, Data Structures, Computer Organization and Architecture, Computer Operating
              Systems, Programming WWW, Trustworthy and Responsible AI.
            </p>
          </article>
          <article className="entryCard">
            <h3>Certifications</h3>
            <p className="entryMeta">Completed: None yet</p>
            <p>Currently working toward CompTIA A+ and CompTIA Security+.</p>
          </article>
        </div>
      );
    }

    if (activePage === "skills") {
      return (
        <div className="sectionBody skillsPanel">
          <p className="skillsIntro">
            Current skill profile reflects foundational knowledge, academic training, and hands-on practice in progress.
          </p>

          <div className="skillsCards">
            <article className="entryCard skillCard">
              <h3>Security Foundations</h3>
              <p className="skillMeta">Current level: learning and building</p>
              <ul className="skillList">
                <li>Blue Team Concepts</li>
                <li>SOC Workflow Basics</li>
                <li>Incident Response Fundamentals</li>
                <li>Security Documentation</li>
              </ul>
            </article>

            <article className="entryCard skillCard">
              <h3>Core IT Knowledge</h3>
              <p className="skillMeta">Built through coursework and labs</p>
              <ul className="skillList">
                <li>Computer Systems</li>
                <li>Operating Systems</li>
                <li>Computer Architecture</li>
                <li>Networking Fundamentals</li>
              </ul>
            </article>

            <article className="entryCard skillCard">
              <h3>Programming</h3>
              <p className="skillMeta">Academic and portfolio development</p>
              <ul className="skillList">
                <li>Java</li>
                <li>JavaScript</li>
                <li>HTML</li>
                <li>CSS</li>
              </ul>
            </article>

            <article className="entryCard skillCard">
              <h3>Professional Skills</h3>
              <p className="skillMeta">Collaboration and communication</p>
              <ul className="skillList">
                <li>Incident Reporting</li>
                <li>Technical Documentation</li>
                <li>Communication</li>
                <li>Team Collaboration</li>
              </ul>
            </article>

            <article className="entryCard skillCard practiceCard">
              <h3>Hands-On Practice</h3>
              <p>
                Actively building practical skills through sandbox platforms such as TryHackMe,
                with emphasis on defensive thinking and investigation workflow practice.
              </p>
            </article>
          </div>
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

    return null;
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
                aria-current={activePage === item.key ? "page" : undefined}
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
            <p className="role">Cybersecurity Undergraduate</p>
            <h1>
              Hello I&apos;m <span>Yuri Martins</span>
            </h1>
            <p className="summary">
              I am focused on building a blue team career path, including SOC analyst roles, with
              long-term growth toward purple team responsibilities. This portfolio is built for
              recruiters and interviewers to quickly review my coursework, skills, and current
              certification progress.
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
              <img className="avatarPhoto" src={profileImageSrc} alt="Yuri Martins headshot" />
            </div>
          </div>
        </section>
      </main>

      <section className="contentSection">
        <h2>{sectionTitles[activePage]}</h2>
        <p className="sectionLead">{sectionDescriptions[activePage]}</p>
        {renderActiveSection()}
      </section>

      <footer className="siteFooter">
        <p>© Yuri Martins 2026</p>
      </footer>

      <div className="assistantDock">
        {showAssistantHint && !isAssistantOpen && (
          <p className="assistantHint">Chat with AI to ask anything about Yuri!</p>
        )}
        <button
          type="button"
          className={`assistantFab ${isAssistantOpen ? "open" : ""}`}
          onClick={toggleAssistant}
          aria-label={isAssistantOpen ? "Close AI assistant" : "Open AI assistant"}
          aria-expanded={isAssistantOpen}
          aria-controls="assistant-panel"
        >
          <BsStars aria-hidden="true" />
        </button>
      </div>

      {isAssistantOpen && (
        <aside className="assistantPanel" id="assistant-panel" aria-label="AI assistant chat panel">
          <div className="assistantPanelHeader">
            <h3>AI Assistant</h3>
            <button type="button" className="assistantClose" onClick={() => setIsAssistantOpen(false)}>
              Close
            </button>
          </div>
          {renderAssistantChat()}
        </aside>
      )}
    </div>
  );
}

export default App;





