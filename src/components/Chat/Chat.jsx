'use client';
import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X, Sparkles } from 'lucide-react';

const prompts = ['What are Vikash’s key skills?', 'Tell me about his projects', 'What is his education?'];
export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Hi! I can answer questions about Vikash’s skills, projects, and background. What would you like to know?' }]);
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const chatBodyRef = useRef(null);
  useEffect(() => {
    const body = chatBodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [messages, loading, open]);
  async function send(question) {
    const text = question.trim();
    if (!text || loading) return;
    const next = [...messages, { role: 'user', content: text }];
    setMessages(next); setValue(''); setLoading(true);
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'user', content: text }] }) });
      const data = await response.json();
      setMessages(current => [...current, { role: 'assistant', content: response.ok ? data.answer : data.error || 'Something went wrong. Please try again.' }]);
    } catch { setMessages(current => [...current, { role: 'assistant', content: 'Unable to connect. Please try again or email Vikash directly.' }]); }
    finally { setLoading(false); }
  }
  return <div className="chat-widget">{open && <section className="chat-panel" aria-label="Portfolio assistant"><div className="chat-header"><div className="chat-avatar"><Sparkles size={19}/></div><div><strong>Ask about Vikash</strong><span>AI portfolio assistant</span></div><button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={20}/></button></div><div ref={chatBodyRef} className="chat-body" aria-live="polite">{messages.map((message, index) => <div className={`chat-message ${message.role}`} key={index}>{message.content}</div>)}{loading && <div className="chat-message assistant">Thinking…</div>}{messages.length === 1 && <div className="chat-prompts">{prompts.map(prompt => <button key={prompt} onClick={() => send(prompt)}>{prompt}</button>)}</div>}</div><form className="chat-form" onSubmit={event => { event.preventDefault(); send(value); }}><label className="sr-only" htmlFor="chat-question">Your question</label><input id="chat-question" value={value} onChange={event => setValue(event.target.value)} placeholder="Ask a question…" maxLength={1200} disabled={loading}/><button type="submit" aria-label="Send question" disabled={loading || !value.trim()}><Send size={18}/></button></form><p className="chat-disclaimer">AI can make mistakes. Please verify important details.</p></section>}<button className="chat-launcher" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}>{open ? <X size={22}/> : <MessageCircle size={22}/>}<span>{open ? 'Close' : 'Ask about me'}</span></button></div>;
}

