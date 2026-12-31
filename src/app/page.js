'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Moon, Sun, Menu, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { projects } from '@/data/projects';
import Contact from '@/components/Contact/Contact';
import Chat from '@/components/Chat/Chat';

const skills = [
  ['Backend & APIs', 'Java', 'Spring Boot', 'REST APIs', 'Microservices', 'JWT', 'WebSockets'],
  ['Databases & caching', 'MySQL', 'PostgreSQL', 'SQL', 'Redis'],
  ['Frontend & languages', 'JavaScript', 'Python', 'React', 'Next.js', 'HTML', 'CSS'],
  ['Tools & fundamentals', 'Docker', 'Kubernetes', 'Git', 'GitHub', 'Linux', 'DSA', 'OOP'],
];

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? 'project-featured' : ''}`}>
      {project.image ? <Link className={`project-visual ${project.featured ? 'project-visual-featured' : ''}`} href={`/projects/${project.slug}`} aria-label={`View ${project.title} details`}><Image src={project.image} alt={project.imageAlt} width={1600} height={900} sizes="(max-width: 900px) 100vw, 50vw"/><span>{project.imageLabel}</span></Link> : project.slug === 'mygpt' ? <div className="project-visual project-visual-empty"><span>MyGPT screenshot coming soon</span></div> : null}
      <div className="project-card-content">
        <p className="project-kind">{project.type}</p>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <div className="project-summary"><p><strong>Problem</strong>{project.problem}</p><p><strong>What I built</strong>{project.overview}</p></div>
        <div className="tags" aria-label="Technology stack">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="project-links"><Link href={`/projects/${project.slug}`}>Project details <ArrowUpRight size={15}/></Link><a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}</div>
      </div>
    </article>
  );
}

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  function handleMenuKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      menuButtonRef.current?.focus();
    }
  }
  const nav = [['About', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Experience', '#experience'], ['Contact', '#contact']];
  return <main>
    <a className="skip-link" href="#about">Skip to content</a>
    <header className="site-header" onKeyDown={handleMenuKeyDown}><nav className="nav-shell" aria-label="Main navigation"><a className="wordmark" href="#home" aria-label="Vikash Kushwaha, home">VK<span>.</span></a><div id="main-navigation" className={`nav-links ${open ? 'is-open' : ''}`}>{nav.map(([label, href]) => <a key={href} onClick={() => setOpen(false)} href={href}>{label}</a>)}</div><div className="nav-actions"><button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}</button><a className="nav-contact" href="#contact">Get in touch <ArrowUpRight size={15}/></a><button ref={menuButtonRef} className="icon-button menu-button" onClick={() => setOpen(!open)} aria-controls="main-navigation" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button></div></nav></header>
    <section className="hero wrap" id="home"><div className="hero-copy"><p className="hero-role">Java Backend Developer</p><h1>Vikash Kushwaha<span>.</span></h1><p className="hero-description">I build REST APIs and backend services with Java, Spring Boot, MySQL and Redis.</p><p className="hero-availability">Open to internships and full-time roles</p><div className="hero-actions"><a className="button-primary" href="https://drive.google.com/file/d/10ZGCzoxxjd0WrNBYwH23lhrqnAX7rUot/view?usp=sharing" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={17}/></a><a className="button-secondary" href="#projects">See projects <ArrowRight size={17}/></a></div><div className="hero-social"><a href="https://github.com/its-vikash-Kushwaha" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/vikash-kushwaha-a97775250/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="mailto:vikashkus7309@gmail.com"><Mail size={17}/> Email</a></div></div><div className="hero-aside"><div className="portrait-frame"><Image src="/profile.png" alt="Vikash Kushwaha" width={500} height={560} priority/></div></div></section>
    <section className="wrap content-section about-section" id="about"><div className="section-heading"><div><p className="eyebrow">About</p><h2>Building thoughtful backend systems.</h2></div><p>I’m a Java Backend Developer and B.Tech Computer Science student at KIET, graduating in 2027. I’m interested in clean APIs, data models, and solving practical problems.</p></div></section>
    <section className="work-section content-section" id="projects"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Projects</h2></div><p>Applications exploring backend development, data, and practical user experiences.</p></div><div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project}/>)}</div><div className="contributions"><div><h3>Open-source contributions</h3><p>Explore my work on Eventra and LeetJournal.</p></div><div><a href="https://github.com/its-vikash-Kushwaha/Eventra" target="_blank" rel="noreferrer">Eventra <ArrowUpRight size={16}/></a><a href="https://github.com/its-vikash-Kushwaha/leet-journal" target="_blank" rel="noreferrer">LeetJournal <ArrowUpRight size={16}/></a><a href="https://github.com/its-vikash-Kushwaha" target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={16}/></a></div></div></div></section>
    <section className="wrap content-section skills-section" id="skills"><div className="section-heading"><div><p className="eyebrow">What I work with</p><h2>Skills</h2></div><p>Technologies and foundations I use across backend and full-stack development.</p></div><div className="skills-grid">{skills.map(([category, ...items]) => <div className="skill-card" key={category}><h3>{category}</h3><div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></section>
    <section className="background-section content-section" id="experience"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Background</p><h2>Experience & education</h2></div><p>My project experience, education, and continued learning.</p></div><div className="background-grid"><div><h3>Experience</h3><div className="detail-row"><span>Internship</span><div><h4>Infosys Springboard</h4><p>FarmXChain internship project.</p>{/* TODO: Add internship dates and individual contributions. */}</div></div><div className="detail-row"><span>Training</span><div><h4>C-DOT project training</h4>{/* TODO: Add training dates, project details, and individual contributions. */}</div></div><h3 className="background-subheading">Education</h3><div className="detail-row"><span>2024–2027</span><div><h4>B.Tech, Computer Science</h4><p>KIET Group of Institutions, Delhi NCR · CGPA 8.4 / 10</p></div></div><div className="detail-row"><span>2021–2024</span><div><h4>Diploma, Computer Science Engineering</h4><p>Government Polytechnic, Mau · 80%</p></div></div><div className="detail-row"><span>2021</span><div><h4>High School</h4><p>Janta High School, Ghazipur · 82%</p></div></div></div><div><h3>Certifications</h3><div className="detail-row"><span>AWS</span><div><h4>AWS Certified Cloud Practitioner</h4>{/* TODO: Add credential link and date. */}</div></div><div className="detail-row"><span>Oracle</span><div><h4>Oracle OCI Data Science Professional</h4>{/* TODO: Add credential link and date. */}</div></div><div className="detail-row"><span>Aug 2025</span><div><h4>Cybersecurity Analyst Job Simulation</h4><p>Forage</p></div></div><div className="detail-row"><span>Jun 2025</span><div><h4>Learn Programming with Java</h4><p>Wingspan</p></div></div><div className="detail-row"><span>May 2025</span><div><h4>Cybersecurity Foundation</h4><p>Palo Alto Networks Academy</p></div></div></div></div></div></section>
    <Contact/><Chat/>
  </main>;
}



