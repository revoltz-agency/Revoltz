import React from 'react';
import './site.css';

const audit = "https://wa.me/917709921427?text=Hi%20Revoltz%2C%20I%27d%20like%20a%20free%20AI%20audit";
const links = [['Products','products'],['Services','services'],['Founder','founder'],['FAQ','faq']];
const faq = [
 ['What happens in the free AI business audit?', 'Tell me about your business on WhatsApp. I will look at your website, enquiries and repetitive work and suggest practical improvements. There is no obligation to buy.'],
 ['Is the AI auditor on this page a live AI tool?', 'No. The old sample auditor has been removed. Your free audit is a direct conversation with the founder, not an automated demo.'],
 ['Will we need to replace the tools we already use?', 'Not necessarily. I start with your current setup and recommend the simplest useful improvement.'],
 ['Why trust a one-person company?', 'Our products are live and you can try them yourself. Monthly billing, no lock-in, and you talk directly to the founder.']
];
function Audit({children='Get a free AI audit on WhatsApp', className=''}) {
 return <a className={'rz-button '+className} href={audit} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}
export default function RevoltzSite() {
 return <div className="rz-site" id="top">
 <a className="rz-skip" href="#main">Skip to content</a>
 <header className="rz-header"><div className="rz-shell rz-nav"><a className="rz-wordmark" href="#top">revoltz<span>.</span></a><nav aria-label="Main navigation">{links.map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}</nav><Audit>Free AI Audit</Audit></div></header>
 <main id="main">
 <section className="rz-shell rz-hero"><p className="rz-kicker">Independent software company · India</p><h1>We build our own AI software.<br/><em>Then we build yours.</em></h1><p className="rz-lead">Revoltz is a one-founder Indian software company. Our products run live in real cafes today - the same hands that built them will build your website or automation.</p><div className="rz-actions"><Audit/><a className="rz-button rz-secondary" href="#products">See our live products ↓</a></div></section>
 <section className="rz-shell rz-section" id="products"><p className="rz-kicker">01 / Products</p><h2>Our software, running live right now</h2><div className="rz-grid rz-two">
 <article className="rz-card"><div className="rz-product-line"><span className="rz-product-name">DineTap</span><span className="rz-status">Live product</span></div><h3>Better ordering for cafes.</h3><p>QR menu + table ordering for Indian cafes. Rs 999/month, zero commission.</p><div className="rz-card-actions"><a className="rz-button" href="https://dinetap.revoltz.cc/customer.html?restaurant=cafe-chaska&table=T01" target="_blank" rel="noopener noreferrer">Try the live sample menu ↗</a><a href="https://dinetap.revoltz.cc" target="_blank" rel="noopener noreferrer">Visit DineTap ↗</a></div></article>
 <article className="rz-card"><div className="rz-product-line"><span className="rz-product-name">ClinicTap</span><span className="rz-status rz-early">Early access</span></div><h3>Simple clinic appointments.</h3><p>Appointment booking for clinics. In early access.</p><div className="rz-card-actions"><a className="rz-button" href="https://clinictap.onrender.com" target="_blank" rel="noopener noreferrer">Explore ClinicTap ↗</a></div></article>
 </div><p className="rz-proof">No paid actors. No stock case studies. Click and try everything yourself.</p></section>
 <section className="rz-shell rz-section" id="services"><p className="rz-kicker">02 / Services</p><h2>What we do for you</h2><div className="rz-grid rz-three">
 <article className="rz-card"><p className="rz-kicker">01</p><h3>Website</h3><p>Up to 5 pages, mobile-first, WhatsApp button, Google Maps, basic SEO.</p><div className="rz-price">Rs 4,999 <small>one-time</small></div><p>+ Rs 399/month care plan (hosting, updates, small changes).</p><Audit>Talk about your website</Audit></article>
 <article className="rz-card"><p className="rz-kicker">02</p><h3>AI automation</h3><p>WhatsApp bookings, Instagram auto-replies, review reminders.</p><div className="rz-price">Rs 2,999 <small>setup</small></div><p>+ Rs 499/month.</p><Audit>Talk about automation</Audit></article>
 <article className="rz-card"><p className="rz-kicker">03</p><h3>Lead follow-up</h3><p>Never lose an enquiry again.</p><div className="rz-price">Ask me for pricing.</div><Audit>Discuss lead follow-up</Audit></article>
 </div><aside className="rz-offer"><strong>Founding offer: first 5 customers get 50% off setup.</strong><span>Genuinely limited to 5.</span></aside></section>
 <section className="rz-shell rz-section" id="founder"><p className="rz-kicker">03 / Founder</p><div className="rz-founder"><div><h2>Built by one person who answers your messages.</h2><p>I'm 21 years old, from India, and I'm building Revoltz to make software Indian cafes and clinics can actually afford. I build the products myself and bring that same care to your business. Every message goes directly to me, not a call center.</p><Audit>Talk to the founder</Audit></div></div></section>
 <section className="rz-shell rz-section" id="faq"><p className="rz-kicker">04 / FAQ</p><h2>Good questions.</h2><div className="rz-faq">{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className="rz-shell rz-section" id="contact"><div className="rz-final"><p className="rz-kicker">Start a conversation</p><h2>See if AI can help your business - free, on WhatsApp.</h2><Audit/></div></section>
 </main><footer className="rz-shell rz-footer"><a className="rz-wordmark" href="#top">revoltz<span>.</span></a><nav aria-label="Footer navigation">{links.map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}<a href="mailto:revoltz.agency@gmail.com">Email</a><a href="#top">Back to top ↑</a></nav><p>© {new Date().getFullYear()} Revoltz · Made in India</p></footer>
 <div className="rz-mobile-cta"><Audit/></div>
 </div>;
}
