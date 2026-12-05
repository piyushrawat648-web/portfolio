import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';

const apiBaseUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

const projects = [
  {
    number: '01',
    name: 'Food Delivery',
    type: 'MERN Full-Stack',
    description:
      'A multi-role delivery platform with live courier tracking via Socket.IO and geolocation, JWT authentication, role-based authorization, Razorpay payments and OTP-verified delivery.',
    tags: [
      'FireBase',
      'React',
      'Node.js',
      'MongoDB',
      'Socket.IO',
      'Express js',
      'NodeMailer',
      'Google Auth2.0',
      'REST APIS',
      'JWT',
      'Authentication',
      'Authorization',
      'Geolocation',
      'Live Tracking',
      'Razorpay',
    ],
    metric: '31+',
    metricLabel: 'REST APIs',
    accent: 'orange',
    liveUrl: 'https://project18-phi.vercel.app',
    liveLabel: 'Live demo',
    githubUrl: 'https://github.com/piyushrawat648-web/project18',
  },
  {
    number: '02',
    name: 'Job Portal',
    type: 'Real-time Platform',
    description:
      'Recruiter and student workspaces with job management, application workflows and real-time Socket.IO chat.',
    tags: ['React', 'Express','MongoDb','Node js','Real Time Chat','REST APIS','Socket.IO', 'JWT'],
    metric: '18+',
    metricLabel: 'REST APIs',
    accent: 'blue',
    liveUrl: 'https://project-frontend-self.vercel.app',
    githubUrl: 'https://github.com/piyushrawat648-web/project',
  },
  {
    number: '03',
    name: 'Exam Notes AI',
    type: 'AI Study Tool',
    description:
      'An AI revision assistant that turns any topic into concise, exam-ready notes with secure Firebase authentication.',
    tags: ['AI', 'Firebase', 'Payments', 'React'],
    metric: 'AI',
    metricLabel: 'Powered',
    accent: 'green',
    liveUrl: 'https://examnotesai-wtqn.onrender.com',
  },
];

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame;
    let particles = [];

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: 48 }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.offsetWidth) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.offsetHeight) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(173, 255, 47, .38)';
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('sending');
    setErrorMessage('');
    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send your message.');
      setStatus('sent');
      
    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message || 'Unable to send your message. Please try again.');
    }
    finally{
      setForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <main>
      <ParticleField />
      <nav className="nav">
        <a className="brand" href="#home" aria-label="Piyush Rawat home">
          <span>PR</span>
          <i />
          <div className="brand-name"><strong>Piyush Rawat</strong><small>Full-stack developer</small></div>
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
        <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={16} /></a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid">
          <Reveal className="hero-copy">
            <p className="eyebrow"><span /> Available for opportunities</p>
            <h1>
              I build digital
              <strong>products that work.</strong>
            </h1>
            <p className="hero-description">
              I turn complex ideas into fast, thoughtful web applications — from real-time platforms to secure payment flows.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">Explore my work <ArrowUpRight size={18} /></a>
              <a className="text-button" href="#about">About me <span>↓</span></a>
            </div>
            <div className="hero-stats" aria-label="Career highlights">
              <div><strong>5+</strong><span>Shipped projects</span></div>
              <div><strong>100+</strong><span>REST APIs</span></div>
              <div><strong>Top 1%</strong><span>Class 12 board</span></div>
            </div>
          </Reveal>

          <Reveal className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-sphere">
              <div className="sphere-glow" />
              <div className="sphere-grid" />
              <Terminal className="sphere-icon" size={58} strokeWidth={1.2} />
              <div className="sphere-label">
                <small>STACK</small>
                <strong>MERN</strong>
              </div>
            </div>
            <div className="floating-card react-card">
              <div className="card-dot" />
              <strong>React</strong>
              <small>Frontend</small>
            </div>
            <div className="floating-card api-card">
              <div className="pulse-dot" />
              <strong>100+ REST APIs</strong>
              <small>Built & tested</small>
            </div>
          </Reveal>
        </div>
        <div className="hero-footer">
          <p><MapPin size={15} /> Dehradun, India</p>
          <div className="scroll-mark"><span>Scroll</span><i /></div>
        </div>
      </section>

      <section className="work section" id="work">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow"><span /> Selected work</p>
            <h2>Built for the <em>real world.</em></h2>
          </div>
          <p>From role-based platforms to AI tools—here are projects that solve actual problems.</p>
        </Reveal>

        <div className="project-list">
          {projects.map((project) => (
            <Reveal className="project" key={project.number}>
              <div className="project-info">
                <div className="project-number">{project.number}</div>
                <p>{project.type}</p>
                <h3>{project.name}</h3>
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <p className="project-description">{project.description}</p>
                {(project.liveUrl || project.githubUrl) && (
                  <div className="project-links">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        {project.liveLabel || 'Live demo'} <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        <Github size={14} /> Source code
                      </a>
                    )}
                  </div>
                )}
                <div className="project-metric">
                  <strong>{project.metric}</strong>
                  <span>{project.metricLabel}</span>
                </div>
              </div>
              <div className={`project-stage ${project.accent}`}>
                <div className="browser-window">
                  <div className="browser-bar">
                    <i /><i /><i />
                    <span>
                      {project.accent === 'orange'
                        ? 'Vingo · Customer onboarding'
                        : project.accent === 'blue'
                          ? 'JobPortal · Find your next role'
                          : 'Exam Notes AI · Study assistant'}
                    </span>
                  </div>
                  {project.accent === 'orange' && (
                    <img
                      className="project-screenshot"
                      src="/images/food-delivery-signup.png"
                      alt="Vingo food delivery account sign-up screen"
                    />
                  )}
                  {project.accent === 'blue' && (
                    <img
                      className="project-screenshot"
                      src="/images/job-portal-home.png"
                      alt="Job Portal homepage with job search and featured roles"
                    />
                  )}
                  {project.accent === 'green' && (
                    <img
                      className="project-screenshot"
                      src="/images/exam-notes-ai.png"
                      alt="Exam Notes AI landing page and study features"
                    />
                  )}
                  {project.accent === 'orange' && (
                    <div className="app-preview food-preview">
                      <aside><b>eats.</b><span /><span /><span /></aside>
                      <div className="preview-main">
                        <div className="preview-nav"><span>Explore</span><b>Cart (2)</b></div>
                        <div className="food-hero"><small>Fresh from the kitchen</small><strong>Good food.<br />Great mood.</strong></div>
                        <div className="food-cards"><i /><i /><i /></div>
                      </div>
                    </div>
                  )}
                  {project.accent === 'blue' && (
                    <div className="app-preview job-preview">
                      <aside><b>Jobly</b><span /><span /><span /></aside>
                      <div className="preview-main">
                        <div className="preview-nav"><span>Dashboard</span><b>Post a job</b></div>
                        <div className="job-search">Search roles, skills, companies <i>⌕</i></div>
                        <div className="job-cards"><i /><i /><i /></div>
                      </div>
                    </div>
                  )}
                  {project.accent === 'green' && (
                    <div className="app-preview ai-preview">
                      <aside><b>NoteAI</b><span /><span /></aside>
                      <div className="preview-main">
                        <div className="preview-nav"><span>Exam Assistant</span><b>My notes</b></div>
                        <div className="ai-input">Explain data structures... <i>↑</i></div>
                        <div className="ai-result"><strong>Key concepts</strong><span /><span /><span /></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <Reveal className="about-grid">
          <div className="about-title">
            <p className="eyebrow"><span /> About me</p>
            <h2>Code with purpose.<br /><em>Design with intent.</em></h2>
          </div>
          <div className="about-copy">
            <p>I&apos;m Piyush, a MERN developer focused on building products that are intuitive to use and solid underneath. I enjoy turning complex requirements into clean, responsive experiences.</p>
            <p>Currently pursuing my MCA while keeping a strong focus on real-world full-stack development, DSA and system design.</p>
            <div className="education-line">
              <span>2026 — 2028</span>
              <strong>MCA · Uttaranchal University</strong>
            </div>
            <div className="credential-line">
              <span>Certification</span>
              <strong>Full Stack Development · HLD · DSA</strong>
            </div>
          </div>
        </Reveal>

        <Reveal className="skills-panel">
          <div className="skills-heading"><Terminal size={20} /><span>Technical stack</span></div>
          <div className="skill-cloud">
            {['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'Git', 'REST APIs', 'JWT', 'Tailwind CSS', 'Socket.IO', 'DSA'].map((skill, index) => (
              <span key={skill} style={{ '--i': index }}>{skill}</span>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="experience section" id="experience">
        <Reveal className="experience-heading">
          <p className="eyebrow"><span /> Experience</p>
          <h2>Where I&apos;ve <em>contributed.</em></h2>
        </Reveal>
        <Reveal className="timeline">
          <div className="timeline-marker"><span /></div>
          <div className="timeline-date">Aug — Oct 2025</div>
          <div className="timeline-content">
            <p>Web Developer Intern</p>
            <h3>Alpha Innovation</h3>
            <ul>
              <li>Built and maintained responsive React applications.</li>
              <li>Designed REST APIs with Node, Express and MongoDB.</li>
              <li>Collaborated across teams to deliver milestones.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="contact section" id="contact">
        <Reveal className="contact-grid">
          <div className="contact-copy">
            <p className="eyebrow"><span /> Contact</p>
            <h2>Have a project?<br /><em>Let&apos;s build it.</em></h2>
            <p>I&apos;m open to full-time roles, internships and freelance collaborations.</p>
            <div className="contact-details">
              <a href="mailto:piyushrawat648@gmail.com"><Mail size={18} /><span><small>Email</small>piyushrawat648@gmail.com</span></a>
              <a href="tel:+917895327331"><Phone size={18} /><span><small>Phone</small>+91 78953 27331</span></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>Your name</span>
              <input
                required
                name="name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="Piyush Rawat"
              />
            </label>
            <label>
              <span>Email address</span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                placeholder="piyushrawat648@company.com"
              />
            </label>
            <label>
              <span>Tell me about the project</span>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                placeholder="A few details..."
                rows="4"
              />
            </label>
            <button className="submit-button" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
              <Send size={17} />
            </button>
            {status === 'sent' && (
              <p className="form-status success" role="status">
                Thank you! A confirmation email has been sent to your inbox.
              </p>
            )}
            {status === 'error' && (
              <p className="form-status error" role="alert">
                {errorMessage} If you need a reply urgently, email me directly.
              </p>
            )}
          </form>
        </Reveal>
      </section>

      <footer>
        <a className="brand" href="#home"><span>PR</span><i /></a>
        <p>© 2026 Piyush Rawat</p>
        <div className="socials">
          <a href="https://www.linkedin.com/in/piyush-rawat-17539836a" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href="https://github.com/piyushrawat648-web" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href="mailto:piyushrawat648@gmail.com" aria-label="Email"><Mail size={18} /></a>
        </div>
      </footer>
    </main>
  );
}

export default App;
