'use client';
import { useState } from 'react';
import { Mail, Linkedin, Globe, Github, Send, CheckCircle, MapPin } from 'lucide-react';
import styles from './Contact.module.css';

const contacts = [
  { icon: <Mail size={20}/>, label: 'Email', value: 'vikashkus7309@gmail.com', href: 'mailto:vikashkus7309@gmail.com' },
  { icon: <Linkedin size={20}/>, label: 'LinkedIn', value: 'linkedin.com/in/vikash-kushwaha', href: 'https://www.linkedin.com/in/vikash-kushwaha-a97775250/' },
  { icon: <Globe size={20}/>, label: 'LeetCode', value: 'leetcode.com/u/its_vikash_kushwaha', href: 'https://leetcode.com/u/its_vikash_kushwaha' },
  { icon: <MapPin size={20}/>, label: 'Location', value: 'Muradnagar, Delhi NCR, India' },
];
export default function Contact() {
  const [status, setStatus] = useState('idle');
  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    const data = new FormData(form);
    data.append('access_key', 'b620be6f-97bf-49eb-997c-1892e0404108');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Submission failed');
      form.reset(); setStatus('success');
    } catch { setStatus('error'); }
  }
  return <><section id="contact" className={`section ${styles.contact}`}><div className={styles.heading}><span className={styles.label}>Contact</span><h2 className={styles.title}>Let’s work together</h2><p className={styles.subtitle}>I’m open to internships and full-time opportunities. Get in touch to discuss a role or project.</p></div><div className={styles.grid}><div className={styles.infoCard}><div className={styles.contactList}>{contacts.map(item => <div className={styles.contactRow} key={item.label}><div className={styles.contactIcon}>{item.icon}</div><div className={styles.contactText}><span className={styles.contactLabel}>{item.label}</span>{item.href ? <a href={item.href} target={item.href.startsWith('https:') ? '_blank' : undefined} rel="noreferrer" className={styles.contactValue}>{item.value}</a> : <span className={styles.contactValue}>{item.value}</span>}</div></div>)}</div><div className={styles.socials}><a href="https://github.com/its-vikash-Kushwaha" target="_blank" rel="noreferrer" className={styles.social} aria-label="GitHub"><Github size={19}/></a><a href="https://www.linkedin.com/in/vikash-kushwaha-a97775250/" target="_blank" rel="noreferrer" className={styles.social} aria-label="LinkedIn"><Linkedin size={19}/></a><a href="mailto:vikashkus7309@gmail.com" className={styles.social} aria-label="Email"><Mail size={19}/></a></div></div><div className={styles.formWrap}>{status === 'success' ? <div className={styles.success} role="status"><CheckCircle size={48}/><h3>Message sent</h3><p>Thank you for getting in touch.</p><button onClick={() => setStatus('idle')} className={styles.backBtn}>Send another message</button></div> : <form className={styles.form} onSubmit={handleSubmit}><div className={styles.formRow}><div className={styles.field}><label htmlFor="cf-name">Full name</label><input id="cf-name" name="name" placeholder="Your name" required disabled={status === 'sending'}/></div><div className={styles.field}><label htmlFor="cf-email">Email address</label><input id="cf-email" name="email" type="email" placeholder="you@company.com" required disabled={status === 'sending'}/></div></div><div className={styles.field}><label htmlFor="cf-subject">Subject</label><input id="cf-subject" name="subject" placeholder="Opportunity or collaboration" disabled={status === 'sending'}/></div><div className={styles.field}><label htmlFor="cf-message">Message</label><textarea id="cf-message" name="message" rows="5" placeholder="Tell me about your opportunity or project" required disabled={status === 'sending'}/></div>{status === 'error' && <p role="alert">Unable to send your message. Please try again or <a href="mailto:vikashkus7309@gmail.com">email me directly</a>.</p>}<button type="submit" className={styles.submitBtn} disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : <>Send message <Send size={17}/></>}</button></form>}</div></div></section><footer className={styles.footer}><div className={styles.footerInner}><span className={styles.footerLogo}>VK<span>.</span></span><p className={styles.footerText}>© {new Date().getFullYear()} Vikash Kushwaha · Java Backend Developer</p><div className={styles.footerLinks}><a href="https://github.com/its-vikash-Kushwaha" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/vikash-kushwaha-a97775250/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:vikashkus7309@gmail.com">Email</a></div></div></footer></>;
}
