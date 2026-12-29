import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? { title: `${project.title} | Vikash Kushwaha, Java Backend Developer`, description: project.description } : {};
}

export default async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <main className="case-page">
    <header className="case-header"><div className="wrap case-header-inner"><Link className="wordmark" href="/">VK<span>.</span></Link><Link className="case-back" href="/#projects"><ArrowLeft size={16}/> All projects</Link></div></header>
    <article className="wrap case-content">
      <div className="case-intro"><p className="eyebrow">{project.type}</p><h1>{project.title}<span>.</span></h1><p className="case-lede">{project.description}</p><div className="case-actions"><a className="button-primary" href={project.github} target="_blank" rel="noreferrer"><Github size={17}/> View repository <ArrowUpRight size={16}/></a>{project.live && <a className="button-secondary" href={project.live} target="_blank" rel="noreferrer">View live demo <ArrowUpRight size={16}/></a>}</div></div>
      {project.image && <figure className="case-visual"><a href={project.image} target="_blank" rel="noreferrer"><Image src={project.image} alt={project.imageAlt} width={1600} height={900} sizes="(max-width: 1200px) 100vw, 1180px"/></a><figcaption>{project.imageLabel} · Select image to view full size</figcaption></figure>}
      <div className="case-layout"><div className="case-main"><section><p className="eyebrow">Overview</p><h2>Overview</h2><p>{project.overview}</p>{project.context && <p>{project.context}</p>}</section><section><p className="eyebrow">Features</p><h2>Key features</h2><ul className="case-features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section></div><aside className="case-aside"><p className="eyebrow">Technology</p><h2>Built with</h2><div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div><p className="case-aside-note">Explore the repository for implementation details and the latest project updates.</p></aside></div>
      <div className="case-next"><p>More work to explore</p><Link href="/#projects">Back to projects <ArrowUpRight size={18}/></Link></div>
    </article>
    <footer className="case-footer"><div className="wrap">© {new Date().getFullYear()} Vikash Kushwaha <a href="mailto:vikashkus7309@gmail.com">Get in touch <ArrowUpRight size={15}/></a></div></footer>
  </main>;
}

