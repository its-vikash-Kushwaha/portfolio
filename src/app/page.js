'use client';

import { useState } from 'react';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Moon, Sun, Menu, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import Contact from '@/components/Contact/Contact';
import Chat from '@/components/Chat/Chat';

const skills = [
  ['Backend & APIs', 'Java', 'Spring Boot', 'REST APIs', 'JWT', 'WebSockets'],
  ['Databases', 'MySQL', 'PostgreSQL', 'SQL'],
  ['Languages & frontend', 'JavaScript', 'Python', 'React', 'Next.js', 'HTML', 'CSS'],
  ['Tools & fundamentals', 'Git', 'GitHub', 'Linux', 'DSA', 'OOP'],
];
function ProjectCard({ project }) {
  return <article className={`project-card ${project.featured ? "project-featured" : ""}`}><div className="project-top"><span>{project.number} / {project.type}</span><ArrowUpRight size={20} aria-hidden="true" /></div><h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3><p>{project.description}</p><ul className="features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul><div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-links"><Link href={`/projects/${project.slug}`}>View details <ArrowUpRight size={15} /></Link><a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}</div></article>;
}
export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  return <main>
    <a className="skip-link" href="#projects">Skip to content</a>
    <header className="site-header"><nav className="nav-shell" aria-label="Main navigation"><a className="wordmark" href="#home">VK<span>.</span></a><div className={`nav-links ${open ? 'is-open' : ''}`}><a onClick={() => setOpen(false)} href="#projects">Projects</a><a onClick={() => setOpen(false)} href="#about">Skills</a><a onClick={() => setOpen(false)} href="#experience">Education</a><a onClick={() => setOpen(false)} href="#contact">Contact</a></div><div className="nav-actions"><button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}</button><a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={15}/></a><button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button></div></nav></header>
    <section className="hero wrap" id="home"><div className="hero-copy"><p className="eyebrow"><span className="status-dot"/> BACKEND DEVELOPER · DELHI NCR</p><h1>Hi, I’m Vikash.<br/><span>I build the systems<br/>behind the experience.</span></h1><p className="hero-description">A backend-focused developer working with Java, Spring Boot, databases, and REST APIs. I enjoy turning ideas into reliable, thoughtful software.</p><div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowDownRight size={18}/></a><a className="button-secondary" href="https://drive.google.com/file/d/10ZGCzoxxjd0WrNBYwH23lhrqnAX7rUot/view?usp=sharing" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={17}/></a></div><div className="hero-social"><a href="https://github.com/its-vikash-Kushwaha" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/vikash-kushwaha-a97775250/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="mailto:vikashkus7309@gmail.com"><Mail size={17}/> Email</a></div></div><div className="hero-aside"><div className="portrait-frame"><img src="/profile.png" alt="Vikash Kushwaha"/><span className="portrait-caption">VIKASH KUSHWAHA <br/> SOFTWARE DEVELOPER</span></div><div className="aside-note"><span>01 — INTRODUCTION</span><p>Curious about how things work.<br/>Focused on building them well.</p></div></div></section>
    <section className="work-section" id="projects"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Projects with purpose<span>.</span></h2></div><p>A selection of applications exploring backend development, data, and useful user experiences.</p></div><div className="project-grid">{projects.map(project => <ProjectCard key={project.number} project={project}/>)}</div><div className="contributions"><div><p className="eyebrow">ALSO ON GITHUB</p><h3>Open-source contributions</h3><p>Explore my work on Eventra and LeetJournal.</p></div><div><a href="https://github.com/its-vikash-Kushwaha/Eventra" target="_blank" rel="noreferrer">Eventra <ArrowUpRight size={16}/></a><a href="https://github.com/its-vikash-Kushwaha/leet-journal" target="_blank" rel="noreferrer">LeetJournal <ArrowUpRight size={16}/></a><a href="https://github.com/its-vikash-Kushwaha" target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={16}/></a></div></div></div></section>
    <section className="wrap skills-section" id="about"><div className="section-heading"><div><p className="eyebrow">02 / ABOUT & SKILLS</p><h2>Built on fundamentals<span>.</span></h2></div><p>I’m a computer science student at KIET with a particular interest in backend systems, clean data models, and problem solving.</p></div><div className="skills-grid">{skills.map(([category, ...items]) => <div className="skill-card" key={category}><h3>{category}</h3><div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></section>
    <section className="background-section" id="experience"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">03 / BACKGROUND</p><h2>Always learning<span>.</span></h2></div><p>Education and professional development that support my work as a developer.</p></div><div className="background-grid"><div><h3>Education</h3><div className="detail-row"><span>2024 — 2027</span><div><h4>B.Tech, Computer Science</h4><p>KIET Group of Institutions, Delhi NCR · CGPA 8.4 / 10</p></div></div><div className="detail-row"><span>2021 — 2024</span><div><h4>Diploma, Computer Science Engineering</h4><p>Government Polytechnic, Mau · 80%</p></div></div><div className="detail-row"><span>2021</span><div><h4>High School</h4><p>Janta High School, Ghazipur · 82%</p></div></div></div><div><h3>Certifications</h3><div className="detail-row"><span>AUG 2025</span><div><h4>Cybersecurity Analyst Job Simulation</h4><p>Forage</p></div></div><div className="detail-row"><span>JUN 2025</span><div><h4>Learn Programming with Java</h4><p>Wingspan</p></div></div><div className="detail-row"><span>MAY 2025</span><div><h4>Cybersecurity Foundation</h4><p>Palo Alto Networks Academy</p></div></div></div></div></div></section>
    <Contact/>
    <Chat/>
  </main>;
}




