import { Arrow } from './Icons';
import { useState } from 'react';
import { SERVICES, SITE_INFO } from '../data/siteData';
import './Contact.css';

const QUICK_BRIEFS = [
  { label: 'Single Song', service: 'music-production', text: 'Hi, I would like a quote for producing a single worship/gospel song.' },
  { label: 'Worship Album', service: 'music-production', text: 'Hi, we are planning a worship album and need full audio production.' },
  { label: 'Music / Lyric Video', service: 'video-production', text: 'Hi, I want to enquire about a music video or lyric video shoot.' },
  { label: 'Church Live Stream', service: 'live-streaming', text: 'Hi, we need multi-camera live streaming for our church service/event.' },
];

const Contact = ({ selectedService = '', onServiceChange }) => {

  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const busy = status === 'sending';

  function fillBrief(brief) {
    onServiceChange(brief.service);
    setMessage(brief.text);
    setStatus('');
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set('access_key', SITE_INFO.web3formsKey);
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || !(await response.json()).success) throw new Error('Submission failed');
      form.reset();
      setMessage('');
      onServiceChange('');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return <section className="section contact" id="contact">
    <div className="container contact-grid">
      <div className="contact-details">
        <h2>Start a project</h2>
        <p>Tell us what you’re making and when you need it. We’ll reply within 24 hours.</p>
        <address>
          <a href={'mailto:' + SITE_INFO.email}>{SITE_INFO.email}</a>
          <a href={SITE_INFO.phoneHref}>{SITE_INFO.phone}</a>
          <span>{SITE_INFO.location}</span>
        </address>
        <a className="text-link" href={SITE_INFO.whatsappHref} target="_blank" rel="noreferrer">Chat on WhatsApp <Arrow direction="out"/></a>
      </div>
      <form method="post" onSubmit={submit} aria-label="Project enquiry">
        <fieldset disabled={busy}>
          <legend>Start with a template</legend>
          <div className="templates">
            {QUICK_BRIEFS.map(brief => <button key={brief.label} type="button"
              aria-pressed={message === brief.text && selectedService === brief.service}
              onClick={() => fillBrief(brief)}>{brief.label}</button>)}
          </div>
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off"/>
          <div className="form-row">
            <label>Your name<input name="name" autoComplete="name" required/></label>
            <label>Email address<input type="email" name="email" autoComplete="email" required/></label>
          </div>
          <label>Service
            <select name="service" value={selectedService} required
              onChange={event => onServiceChange(event.target.value)}>
              <option value="" disabled>Choose a service</option>
              {SERVICES.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
              <option value="other">Other</option>
            </select>
          </label>
          <label>Project details<textarea name="message" rows="4" value={message}
            onChange={event => setMessage(event.target.value)} required/></label>
          <button className="pill" type="submit">{busy ? 'Sending…' : 'Send enquiry'} <Arrow direction="out"/></button>
        </fieldset>
        <div role="status">
          {status === 'sent' && 'Thanks for reaching out. We’ll get back to you within 24 hours.'}
          {status === 'error' && 'We couldn’t confirm delivery. Please try again or contact us on WhatsApp.'}
        </div>
      </form>
    </div>
  </section>;
};

export default Contact;
