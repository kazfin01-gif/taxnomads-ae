"use client";
import { useState } from "react";

export const metadata = {
  title: "TaxNomads.ae — Australians Moving to the UAE",
  description: "UAE residency and tax setup for Australian nomads and entrepreneurs."
};

export default function RootLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <html lang="en">
      <body>
        <header>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <img src="/globe-logo.png" alt="TaxNomads Logo" style={{ width: 70 }} />
            <span style={{ fontSize: "2rem", fontWeight: "700", color: "var(--gold)" }}>
              TaxNomads.ae
            </span>
          </div>

          <button className="mobile-nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>

          <nav className={menuOpen ? "active" : ""}>
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/uae">UAE Info</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>

        {children}

        <footer>
          © 2026 TaxNomads.ae — Global Tax Strategy for Australian Nomads & Entrepreneurs
        </footer>
      </body>
    </html>
  );
}
