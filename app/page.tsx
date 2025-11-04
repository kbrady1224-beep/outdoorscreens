'use client';
import React from "react";

// Simplified version — no Framer Motion or external UI libraries
// Everything is basic React + simple Tailwind-style classes (works even if Tailwind isn’t configured)

const navLinks = [
  { label: "Screens", href: "#screens" },
  { label: "Why Us", href: "#benefits" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const BRAND = "LKN Outdoor Screens";
const TAGLINE = "Transform your patio, porch, or deck into the perfect outdoor living space";

const services = [
  {
    title: "MagnaTrack Motorized Screens",
    desc: "We proudly install MagnaTrack — the highest quality, self-tensioning motorized screens in the industry.",
  },
  {
    title: "Fixed & Manual Screens",
    desc: "Durable and affordable options to keep out bugs and enhance your space.",
  },
  {
    title: "Custom Enclosures",
    desc: "Complete screened-in living spaces with premium framing and finish options.",
  },
];

const benefits = [
  "Authorized MagnaTrack dealer — industry-leading quality and performance",
  "Locally owned and operated in Lake Norman, NC",
  "Professional installation with attention to detail",
  "Free on-site estimates and design consultation",
];

export default function LKNOutdoorScreens() {
  return (
    <div style={{ fontFamily: 'sans-serif', lineHeight: 1.5, color: '#0f172a' }}>
      <header style={{ position: 'sticky', top: 0, background: '#fff', borderBottom: '1px solid #e2e8f0', zIndex: 10 }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '20px', color: '#0369a1', fontWeight: 'bold' }}>{BRAND}</h1>
          <nav style={{ display: 'flex', gap: '16px', fontSize: '14px' }}>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} style={{ color: '#475569', textDecoration: 'none' }}>{l.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
        <section style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '32px', color: '#0c4a6e' }}>Outdoor comfort, protection, and style — made easy</h2>
          <p style={{ marginTop: '10px', color: '#475569' }}>{TAGLINE}. Featuring <strong>MagnaTrack motorized screens</strong> — the most advanced and durable systems available today.</p>
          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            <a href="#contact" style={{ background: '#0284c7', color: '#fff', padding: '10px 20px', borderRadius: '8px', textDecoration: 'none' }}>Get Free Estimate</a>
            <a href="#screens" style={{ border: '1px solid #0284c7', color: '#0284c7', padding: '10px 20px', borderRadius: '8px', textDecoration: 'none' }}>See Options</a>
          </div>
        </section>

        <section id="screens" style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '28px', color: '#0c4a6e' }}>Our Screen Solutions</h2>
          <p style={{ color: '#475569', marginBottom: '20px' }}>We proudly install <strong>MagnaTrack</strong> — the most advanced screen technology available.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            {services.map((s) => (
              <div key={s.title} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
                <h3 style={{ color: '#0369a1', fontSize: '18px' }}>{s.title}</h3>
                <p style={{ color: '#475569' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="benefits" style={{ marginBottom: '60px', background: '#f0f9ff', padding: '40px 20px', borderRadius: '12px' }}>
          <h2 style={{ fontSize: '28px', color: '#0c4a6e' }}>Why choose {BRAND}?</h2>
          <ul style={{ marginTop: '20px', color: '#475569' }}>
            {benefits.map((b) => (
              <li key={b} style={{ marginBottom: '8px' }}>✅ {b}</li>
            ))}
          </ul>
        </section>

        <section id="pricing" style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '28px', color: '#0c4a6e' }}>Custom Pricing</h2>
          <p style={{ color: '#475569' }}>Every installation is unique — we provide personalized quotes based on your space and preferences.</p>
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', marginTop: '20px' }}>
            <h3 style={{ color: '#0369a1', fontSize: '20px' }}>Custom Screen Installation</h3>
            <p>• Free in-home design consultation<br/>• MagnaTrack motorized or manual options<br/>• Premium materials and colors<br/>• Professional installation and warranty</p>
            <a href="#contact" style={{ display: 'block', background: '#0284c7', color: '#fff', padding: '10px', textAlign: 'center', borderRadius: '8px', marginTop: '10px', textDecoration: 'none' }}>Request Your Quote</a>
          </div>
        </section>

        <section id="testimonials" style={{ marginBottom: '60px', background: '#f0f9ff', padding: '40px 20px', borderRadius: '12px' }}>
          <h2 style={{ fontSize: '28px', color: '#0c4a6e' }}>What our customers say</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginTop: '20px' }}>
            {[1,2,3].map((i) => (
              <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
                <p style={{ fontStyle: 'italic', color: '#475569' }}>“Our MagnaTrack screens transformed our patio. The quality and quiet motor are incredible!”</p>
                <p style={{ color: '#f59e0b', marginTop: '4px' }}>★★★★★</p>
                <p style={{ fontSize: '12px', color: '#64748b' }}>— Happy Homeowner</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '28px', color: '#0c4a6e' }}>Request Your Free Estimate</h2>
          <p style={{ color: '#475569' }}>We’ll reach out within one business day to schedule your visit.</p>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: '16px', color: '#475569' }}>
            <li>📧 info@lknoutdoorscreens.com</li>
            <li>📞 (704) 555-9876</li>
            <li>📍 Lake Norman, NC</li>
          </ul>
          <form onSubmit={(e) => e.preventDefault()} style={{ marginTop: '20px', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
            <label>Name<input required placeholder="Your name" style={{ width: '100%', padding: '8px', marginTop: '4px', marginBottom: '10px' }}/></label>
            <label>Email<input type="email" required placeholder="Email address" style={{ width: '100%', padding: '8px', marginTop: '4px', marginBottom: '10px' }}/></label>
            <label>Message<textarea required placeholder="Tell us about your project" style={{ width: '100%', padding: '8px', height: '100px', marginTop: '4px' }}/></label>
            <button type="submit" style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '10px', width: '100%', borderRadius: '8px', marginTop: '10px' }}>Send Request</button>
          </form>
        </section>
      </main>

      <footer style={{ borderTop: '1px solid #e2e8f0', padding: '20px', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
        © {new Date().getFullYear()} {BRAND}. All rights reserved.
      </footer>
    </div>
  );
}
