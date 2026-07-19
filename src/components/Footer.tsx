import { Link } from '@tanstack/react-router'
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="HIS.pro home">
            <img src="/logo-dwcOvaWw.png" alt="" />
            <span>HIS.pro</span>
          </Link>
          <p>
            A modular hospital information system for clinical, administrative,
            and financial healthcare workflows.
          </p>
          <a className="footer-contact" href="mailto:hello@his.pro">
            <Mail size={16} aria-hidden="true" />
            hello@his.pro
          </a>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <div>
            <h2>Platform</h2>
            <a href="/#modules">Modules</a>
            <a href="/#pricing">Pricing</a>
            <a href="/#faq">FAQ</a>
          </div>
          <div>
            <h2>Solutions</h2>
            <a href="/">Hospitals</a>
            <a href="/">Clinics</a>
            <a href="/">Medical centres</a>
          </div>
          <div>
            <h2>Company</h2>
            <Link to="/about">About</Link>
            <a href="mailto:sales@his.pro">Contact sales</a>
            <a href="mailto:hello@his.pro">Support</a>
          </div>
        </nav>

        <div className="footer-cta">
          <span>
            <ShieldCheck size={16} aria-hidden="true" />
            Secure care operations
          </span>
          <h2>Ready to simplify your facility?</h2>
          <a href="mailto:hello@his.pro">
            Get started
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>Copyright 2026 HIS.pro. All rights reserved.</span>
        <span>Built for healthcare teams.</span>
      </div>
    </footer>
  )
}
