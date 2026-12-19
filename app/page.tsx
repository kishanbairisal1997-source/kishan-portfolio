
const skills = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript"],
  },
  {
    title: "Mobile Development",
    items: [
      "React Native",
      "Android",
      "iOS",
      "Native Modules",
      "Push Notifications",
      "Offline-First Architecture",
    ],
  },
  {
    title: "State Management & APIs",
    items: [
      "Redux",
      "Redux Toolkit",
      "RTK Query",
      "Redux Thunk",
      "Context API",
      "REST APIs",
      "Socket.io",
    ],
  },
  {
    title: "AI & GenAI",
    items: [
      "RAG Chatbots",
      "Botpress",
      "Prompt Engineering",
      "AI-Assisted Development",
      "OpenAI Codex",
      "Cursor",
      "ChatGPT",
      "Claude",
      "Gemini",
      "Grok",
    ],
  },
  {
    title: "Tools & Practices",
    items: [
      "Git",
      "CI/CD",
      "Jest",
      "Agile",
      "Flipper",
      "React Developer Tools",
    ],
  },
  {
    title: "Performance",
    items: ["Lazy Loading", "Memoization", "Code Splitting"],
  },
];

const experience = [
  {
    company: "Innoventes Technologies India Private Ltd",
    role: "Software Engineer (React Native Developer)",
    period: "August 2025 – Present",
    points: [
      "Develop and maintain cross-platform Android and iOS applications using React Native.",
      "Integrate REST APIs and manage application state using Redux and RTK Query.",
      "Implement real-time chat, offline support and native push notification modules.",
      "Build reusable components and optimize performance using lazy loading, memoization and code splitting.",
      "Use AI-assisted development tools for code generation, refactoring, debugging and testing.",
    ],
  },
  {
    company: "Soft Suave Technologies",
    role: "Executive Software Engineer (React Native Developer)",
    period: "May 2022 – July 2025",
    points: [
      "Built and maintained cross-platform Android and iOS applications.",
      "Integrated REST APIs and managed application state using Redux and RTK Query.",
      "Implemented real-time chat, offline support and native push notifications.",
      "Integrated a RAG-based Botpress chatbot into a healthcare application.",
      "Developed reusable components and optimized application performance.",
    ],
  },
  {
    company:
      "Verint Engineer; Krishna Agency; Hawkeye Industrial Security Services (for Lupin Limited)",
    role: "Instrumentation and Automation Engineer",
    period: "September 2019 – May 2022",
    points: [
      "Programmed PLC and SCADA systems and performed system validation.",
      "Calibrated instruments and carried out preventive maintenance.",
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "Disprz",
    category: "Learning & Education",
    description:
      "Developed a white-label mobile learning and training application supporting video content, web links and assessments.",
    technologies: ["React Native", "JavaScript", "RTK Query", "OpenAI Codex"],
    highlight: "White-label Learning Platform",
  },
  {
    number: "02",
    name: "Acilia",
    category: "AI Healthcare",
    description:
      "Built a healthcare application with doctor appointment booking, medicine reminders and to-do lists. Integrated a RAG-powered Botpress chatbot using a custom knowledge base.",
    technologies: ["React Native", "JavaScript", "RTK Query", "Botpress", "RAG"],
    highlight: "RAG-Powered Healthcare Chatbot",
  },
  {
    number: "03",
    name: "eReach",
    category: "Healthcare",
    description:
      "Built a community healthcare application for appointment scheduling, push notifications and one-to-one real-time chat across three user roles.",
    technologies: ["React Native", "JavaScript", "RTK Query", "Socket.io"],
    highlight: "Real-Time Communication",
  },
  {
    number: "04",
    name: "Embrace",
    category: "Maternal & Baby Health",
    description:
      "Developed an application for daily mood check-ins and monitoring maternal and baby health, including baby weight, height and health conditions after delivery.",
    technologies: ["React Native", "JavaScript", "RTK Query"],
    highlight: "Maternal & Baby Health Tracking",
  },
  {
    number: "05",
    name: "Affitu",
    category: "Property Management",
    description:
      "Created a landlord and tenant application with rent billing, online payments, announcements, complaint tracking and document sharing.",
    technologies: ["React Native", "TypeScript", "Redux Thunk"],
    highlight: "Property Management Solution",
  },
  {
    number: "06",
    name: "Yoke Payments",
    category: "POS & Fintech",
    description:
      "Developed a self-checkout POS application with reusable UI components, centralized state management and offline-first product and pricing caching using SQLite.",
    technologies: ["React Native", "TypeScript", "SQLite", "Redux Thunk", "Context API"],
    highlight: "Offline-First POS Application",
  },
];

const highlights = [
  {
    title: "Native Integration",
    description:
      "Built custom push notification UI on Android and iOS and exposed native functionality to React Native through custom native modules.",
  },
  {
    title: "AI-Assisted Engineering",
    description:
      "Use Codex, Cursor, ChatGPT, Claude, Gemini and Grok for code generation, refactoring, debugging and testing, validating output before shipping.",
  },
  {
    title: "Cross-Platform Consistency",
    description:
      "Focused on consistent functionality and performance across Android and iOS applications.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo">
          KB<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      <section className="hero section" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            Mobile Application Developer
          </div>

          <p className="eyebrow">HELLO, I'M KISHAN BAIRISAL</p>

          <h1>
            Building Modern
            <br />
            Mobile Apps for
            <br />
            <span>Android & iOS.</span>
          </h1>

          <p className="hero-description">
            React Native Developer with 4.5+ years of experience
            building and releasing cross-platform mobile
            applications. Passionate about scalable architecture,
            performance and AI-powered experiences.
          </p>

          <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

            <a
                href="/Kishan_Bairisal_Resume.pdf"
                download="Kishan_Bairisal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition"
            >
              Download Resume ↓
          </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>4.5+</h3>
              <p>Years Experience</p>
            </div>
            <div>
              <h3>6</h3>
              <p>Mobile Applications</p>
            </div>
            <div>
              <h3>3</h3>
              <p>Experience Entries</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
  <div className="profile-card">
    <div className="profile-image-wrapper">
      <img
        src="/profile.png"
        alt="Kishan Bairisal - React Native Developer"
        className="profile-image"
      />
    </div>

    <p className="profile-label">REACT NATIVE DEVELOPER</p>

    <h2>Kishan Bairisal</h2>

    <p>JavaScript · TypeScript · React Native</p>

    <div className="profile-line" />

    <div className="profile-bottom">
      <span>Bengaluru, India</span>
      <span>Android & iOS</span>
    </div>
  </div>

  <div className="floating-tag tag-one">React Native</div>
  <div className="floating-tag tag-two">TypeScript</div>
       </div>
      </section>

      <section className="section about-section" id="about">
        <p className="eyebrow">01 / ABOUT ME</p>
        <h2 className="section-title">
          Engineering mobile
          <br />
          <span>experiences that matter.</span>
        </h2>

        <div className="about-grid">
          <p>
            I am a React Native Developer with 4.5+ years of
            experience building and releasing cross-platform
            Android and iOS applications. I have delivered six
            mobile applications across healthcare, learning,
            property management and point-of-sale domains.
          </p>
          <p>
            My expertise includes scalable application architecture,
            reusable components, Redux, RTK Query, REST APIs,
            Socket.io, SQLite offline-first applications and
            native module integration. I also build AI-powered
            experiences using RAG and Botpress.
          </p>
        </div>
      </section>

      <section className="section" id="skills">
        <p className="eyebrow">02 / TECHNICAL SKILLS</p>
        <h2 className="section-title">
          My technology <span>toolkit.</span>
        </h2>

        <div className="skill-groups">
          {skills.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skills-grid">
                {group.items.map((skill) => (
                  <div className="skill-item" key={skill}>
                    <span className="skill-indicator" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <p className="eyebrow">03 / WORK EXPERIENCE</p>
        <h2 className="section-title">
          My professional <span>journey.</span>
        </h2>

        <div className="timeline">
          {experience.map((job) => (
            <div className="timeline-item" key={job.company}>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <p className="timeline-date">{job.period}</p>
                <h3>{job.company}</h3>
                <h4>{job.role}</h4>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <p className="eyebrow">04 / SELECTED PROJECTS</p>
        <h2 className="section-title">
          Applications I've <span>built.</span>
        </h2>
        <p className="section-description">
          Six mobile applications across different industries,
          solving real-world problems with React Native.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number}</span>
                <span>{project.category}</span>
              </div>

              <div className="project-highlight">
                {project.highlight}
              </div>

              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section highlights-section">
        <p className="eyebrow">05 / TECHNICAL HIGHLIGHTS</p>
        <h2 className="section-title">
          Beyond writing <span>code.</span>
        </h2>

        <div className="highlights-grid">
          {highlights.map((item, index) => (
            <article className="highlight-card" key={item.title}>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section education-section">
        <p className="eyebrow">06 / EDUCATION & RECOGNITION</p>
        <h2 className="section-title">
          Education and <span>achievements.</span>
        </h2>

        <div className="education-grid">
          <article className="education-card">
            <p className="timeline-date">2015 – 2019</p>
            <h3>Bachelor of Engineering</h3>
            <p>Electrical and Electronics Engineering</p>
            <p>Patel Institute of Technology, RGPV University, Bhopal</p>
            <strong>CGPA: 8.35 / 10</strong>
          </article>

          <article className="education-card">
            <p className="timeline-date">APRIL 2025</p>
            <h3>Quarterly Award Winner</h3>
            <p>Recognized as a Committed Developer for outstanding performance.</p>
          </article>

          <article className="education-card">
            <p className="timeline-date">COLLEGE ACHIEVEMENT</p>
            <h3>College Topper</h3>
            <p>Ranked 1st in the final semester (8th semester) of B.E.</p>
          </article>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <p className="eyebrow">07 / GET IN TOUCH</p>
        <h2 className="section-title">
          Let's build something
          <br />
          <span>great together.</span>
        </h2>

        <p className="section-description">
          Interested in React Native and Mobile Software
          Engineering opportunities? Let's connect.
        </p>

        <div className="contact-details">
          <a href="mailto:kishanbairisal1997@gmail.com">
            kishanbairisal1997@gmail.com
          </a>
          <a href="tel:+919131973065">+91 91319 73065</a>
        </div>

        <div className="contact-actions">
          <a
            href="https://www.linkedin.com/in/kishan-bairisal/"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/kishanbairisal1997-source"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="logo">
          KB<span>.</span>
        </a>
        <p>Designed & built by Kishan Bairisal © 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
