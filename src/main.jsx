import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Menu, X, Cloud, Server, ShieldCheck, Zap, Globe2,
  Code2, Layers3, Gauge, CheckCircle2, Github, Mail, MapPin,
  ArrowRight, ExternalLink, Terminal, Cpu, Database, Rocket
} from 'lucide-react';
import './styles.css';

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Services', 'services'],
  ['Deployment', 'deployment'],
  ['Contact', 'contact'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const closeMenu = () => setMenuOpen(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="app-shell" id="home">
      <div className="announcement">
        <span className="announcement-dot" />
        <span>Cloud Computing Lab 11</span>
        <span className="announcement-divider">/</span>
        <span className="announcement-muted">React deployment on AWS EC2</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Y React App home">
          <span className="brand-mark">Y</span>
          <span className="brand-name">y<span>.</span>react</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> SIMPLE. MODERN. CLOUD READY.</div>
            <h1>Ideas become<br /><span className="gradient-text">experiences.</span></h1>
            <p className="hero-description">A clean, responsive web experience built with React and prepared for deployment on Amazon EC2.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">Explore the app <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="#deployment"><span className="play-icon">▶</span> How it works</a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars"><span>Y</span><span>R</span><span>☁</span></div>
              <div><strong>Built for learning</strong><small>React · AWS · Nginx</small></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Illustration of a cloud deployment dashboard">
            <div className="visual-glow" />
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="floating-chip chip-top"><span className="chip-icon purple"><Code2 size={16}/></span><span><b>React</b><small>Frontend</small></span></div>
            <div className="floating-chip chip-right"><span className="chip-icon cyan"><Cloud size={16}/></span><span><b>AWS EC2</b><small>Cloud hosting</small></span></div>
            <div className="cloud-card">
              <div className="cloud-card-top"><span className="window-dots"><i/><i/><i/></span><span className="cloud-live"><span/> LIVE PREVIEW</span></div>
              <div className="cloud-illustration"><div className="cloud-back"><Cloud size={84} strokeWidth={1.25}/></div><div className="server-stack"><span/><span/><span/></div><div className="spark spark-a">✦</div><div className="spark spark-b">✧</div></div>
              <div className="cloud-card-bottom"><div><small>Deployment status</small><strong><CheckCircle2 size={15}/> Ready to launch</strong></div><span className="mini-bars"><i/><i/><i/><i/><i/><i/><i/></span></div>
            </div>
            <div className="floating-chip chip-bottom"><span className="chip-icon green"><ShieldCheck size={16}/></span><span><b>Secure setup</b><small>Port 80 · HTTP</small></span></div>
          </div>
        </section>

        <section className="metrics-strip section-wrap" aria-label="Project highlights">
          <div className="metric"><strong>01</strong><span>React frontend</span></div>
          <div className="metric"><strong>02</strong><span>Cloud services</span></div>
          <div className="metric"><strong>100<span>%</span></strong><span>Responsive layout</span></div>
          <div className="metric metric-note"><span className="metric-pulse"/> Ready for EC2 deployment</div>
        </section>

        <section className="section section-wrap" id="about">
          <div className="section-heading">
            <div className="eyebrow"><span className="eyebrow-line"/> ABOUT THIS PROJECT</div>
            <h2>A small project with<br /><span className="gradient-text">a real-world workflow.</span></h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">Y React App is a sample frontend created to demonstrate how a modern web application moves from source code to a live website.</p>
            <div className="about-detail"><p>We use React to build the interface, GitHub to store the code, an EC2 instance to run the deployment commands, and Nginx to serve the production files to visitors.</p><a href="#deployment" className="text-link">See the deployment flow <ArrowRight size={16}/></a></div>
          </div>
          <div className="feature-cards" id="services">
            <article className="feature-card feature-purple"><div className="feature-icon"><Code2 size={22}/></div><span className="feature-number">01 / FRONTEND</span><h3>Built with React</h3><p>Reusable components and a responsive layout that works across desktop, tablet, and mobile screens.</p><a href="#deployment" aria-label="Learn about React deployment"><ArrowUpRight size={19}/></a></article>
            <article className="feature-card feature-cyan"><div className="feature-icon"><Cloud size={22}/></div><span className="feature-number">02 / CLOUD</span><h3>Hosted on AWS</h3><p>An EC2 virtual server provides the compute environment for the production website.</p><a href="#deployment" aria-label="Learn about AWS hosting"><ArrowUpRight size={19}/></a></article>
            <article className="feature-card feature-green"><div className="feature-icon"><Gauge size={22}/></div><span className="feature-number">03 / DELIVERY</span><h3>Served by Nginx</h3><p>Nginx serves the optimized production build through a simple HTTP endpoint.</p><a href="#deployment" aria-label="Learn about Nginx"><ArrowUpRight size={19}/></a></article>
          </div>
        </section>

        <section className="deployment-section" id="deployment">
          <div className="section-wrap deployment-inner">
            <div className="deployment-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line"/> THE DEPLOYMENT FLOW</div>
              <h2>From code to<br /><span className="gradient-text">the cloud.</span></h2>
              <p>Every stage has a purpose. Follow the path from a GitHub repository to a website that visitors can open in their browser.</p>
              <div className="deployment-tags"><span><Terminal size={14}/> Git</span><span><Cpu size={14}/> EC2</span><span><Layers3 size={14}/> Nginx</span></div>
            </div>
            <div className="flow-list">
              <div className="flow-item"><div className="flow-icon"><Github size={19}/></div><div><span>STEP 01</span><strong>Push code to GitHub</strong><small>Keep the React project in a repository.</small></div><CheckCircle2 className="flow-check" size={18}/></div>
              <div className="flow-item"><div className="flow-icon"><Server size={19}/></div><div><span>STEP 02</span><strong>Prepare the EC2 server</strong><small>Install Node.js, npm, and Git.</small></div><CheckCircle2 className="flow-check" size={18}/></div>
              <div className="flow-item"><div className="flow-icon"><Code2 size={19}/></div><div><span>STEP 03</span><strong>Build the React app</strong><small>Run npm install and npm run build.</small></div><CheckCircle2 className="flow-check" size={18}/></div>
              <div className="flow-item"><div className="flow-icon"><Globe2 size={19}/></div><div><span>STEP 04</span><strong>Serve it with Nginx</strong><small>Open the website using the EC2 public IP.</small></div><CheckCircle2 className="flow-check" size={18}/></div>
            </div>
          </div>
        </section>

        <section className="section section-wrap tech-section">
          <div className="section-heading centered-heading"><div className="eyebrow"><span className="eyebrow-line"/> THE TOOLKIT</div><h2>Made with a focused<br /><span className="gradient-text">set of tools.</span></h2><p>Each technology has one clear job in this deployment.</p></div>
          <div className="tech-grid">
            <div className="tech-item"><Code2/><strong>React</strong><span>Build the interface</span></div>
            <div className="tech-item"><Terminal/><strong>Node.js + npm</strong><span>Install and build packages</span></div>
            <div className="tech-item"><Github/><strong>Git + GitHub</strong><span>Version control and source</span></div>
            <div className="tech-item"><Cloud/><strong>Amazon EC2</strong><span>Cloud compute server</span></div>
            <div className="tech-item"><Globe2/><strong>Nginx</strong><span>Serve the production site</span></div>
            <div className="tech-item"><ShieldCheck/><strong>Security Group</strong><span>Control inbound traffic</span></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-grid">
            <div className="contact-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line"/> SAY HELLO</div><h2>Have a question?<br /><span className="gradient-text">Let's connect.</span></h2><p>This is a frontend demonstration. The contact form shows a local confirmation and does not send or store messages on a server.</p><div className="contact-meta"><span><Mail size={17}/> hello@yreactapp.dev</span><span><MapPin size={17}/> Built for Cloud Computing Lab</span></div></div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><strong>Send a message</strong><span>DEMO FORM</span></div>
              {submitted && <div className="form-success"><CheckCircle2 size={17}/> Thanks! Your demo message was submitted locally.</div>}
              <label>Your name<input required type="text" placeholder="Enter your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})}/></label>
              <label>Emails address<input required type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})}/></label>
              <label>Message<textarea required rows="4" placeholder="Write your message..." value={form.message} onChange={e => setForm({...form, message: e.target.value})}/></label>
              <button className="button button-primary submit-button" type="submit">Send message <ArrowUpRight size={17}/></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">Y</span><span className="brand-name">y<span>.</span>react</span></a>
        <p>Built with React. Deployed on AWS EC2.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Y React App. Educational demo project.</span><span>Cloud Computing Lab 11</span></div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
