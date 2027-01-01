import { useState } from "react";
import "./App.css";

const steps = [
  ["01", "Find the right support", "Explore therapist profiles and find someone whose approach feels right for you."],
  ["02", "Book with confidence", "Keep appointments organised in one simple place."],
  ["03", "Stay connected", "A calm space for updates and conversations."]
];

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");

  function handleLogin(event) {
    event.preventDefault();
    setLoginMessage("This is a demo form. Login is not connected yet.");
  }

  return <main className="site-shell">
    <nav className="navbar">
      <a className="brand" href="/"><span className="brand-mark">m</span> mindbridge</a>
      <div className="nav-links"><a href="#how-it-works">How it works</a><a href="#about">About</a></div>
      <div className="nav-actions"><button className="login-button" type="button" onClick={() => { setLoginOpen(true); setLoginMessage(""); }}>Log in</button><a className="nav-cta" href="#get-started">Get started ↗</a></div>
    </nav>
    <section className="hero" id="about"><div className="hero-copy"><p className="eyebrow">A MORE HUMAN WAY TO FIND SUPPORT</p><h1>Your wellbeing deserves <em>the right</em> support.</h1><p className="hero-description">Find a therapist who understands you, make space for meaningful progress, and take the next step at your own pace.</p><div className="hero-actions"><a className="button-primary" href="#get-started">Find your therapist →</a><a className="text-link" href="#how-it-works">See how it works</a></div><p className="reassurance">A thoughtful first step. No pressure, just possibilities.</p></div><div className="hero-art" role="img" aria-label="Abstract illustration representing connection and wellbeing"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-sun"/><div className="art-leaf leaf-one"/><div className="art-leaf leaf-two"/><div className="art-note"><span>✳</span><div><strong>Start where you are.</strong><small>We'll help with the next step.</small></div></div></div></section>
    <section className="intro" id="how-it-works"><p className="eyebrow">SUPPORT THAT MEETS YOU HERE</p><h2>Small steps can lead to meaningful change.</h2><div className="feature-grid">{steps.map(([number,title,description])=><article className="feature-card" key={number}><span className="feature-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="closing" id="get-started"><div><p className="eyebrow">YOUR JOURNEY, YOUR PACE</p><h2>There's no perfect time to begin. There's just <em>your time.</em></h2></div><a className="button-light" href="mailto:hello@mindbridge.example">Explore MindBridge →</a></section>
    <footer><a className="brand" href="/"><span className="brand-mark">m</span> mindbridge</a><span>Built around people, not pressure.</span><span>© {new Date().getFullYear()} MindBridge</span></footer>
    {loginOpen && <div className="login-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setLoginOpen(false); }}>
      <section className="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <button className="login-close" type="button" aria-label="Close login form" onClick={() => setLoginOpen(false)}>×</button>
        <span className="brand-mark login-mark">m</span>
        <p className="eyebrow">WELCOME BACK</p>
        <h2 id="login-title">Log in to MindBridge</h2>
        <p className="login-intro">Continue your journey at your own pace.</p>
        <form onSubmit={handleLogin}>
          <label htmlFor="login-email">Email address</label>
          <input id="login-email" type="email" placeholder="you@example.com" autoComplete="email" required />
          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" placeholder="Enter your password" autoComplete="current-password" required />
          <button className="button-primary login-submit" type="submit">Log in</button>
        </form>
        {loginMessage && <p className="login-message" role="status">{loginMessage}</p>}
        <p className="login-signup">New to MindBridge? <a href="#get-started" onClick={() => setLoginOpen(false)}>Get started</a></p>
      </section>
    </div>}
  </main>;
}
