export default function ServicesPage() {
  return (
    <main style={{ padding: "80px 60px" }}>
      <h2 style={{ color: "var(--gold)", fontSize: "2.2rem" }}>Our Services</h2>
      <div style={{ display: "grid", gap: 40, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", marginTop: 40 }}>
        <div style={{ background: "var(--darkgray)", padding: 25, borderRadius: 10, border: "1px solid #555" }}>
          <h3 style={{ color: "var(--gold)" }}>UAE Residency Setup</h3>
          <p>Comprehensive visa and residency coordination for Australians seeking tax residency in the UAE.</p>
        </div>
        <div style={{ background: "var(--darkgray)", padding: 25, borderRadius: 10, border: "1px solid #555" }}>
          <h3 style={{ color: "var(--gold)" }}>Free‑Zone Company Formation</h3>
          <p>Establish your own entity in DMCC, IFZA, or other tax‑free zones for optimal compliance and benefits.</p>
        </div>
        <div style={{ background: "var(--darkgray)", padding: 25, borderRadius: 10, border: "1px solid #555" }}>
          <h3 style={{ color: "var(--gold)" }}>Banking & Compliance</h3>
          <p>Secure corporate accounts and maintain international regulatory compliance with ease.</p>
        </div>
      </div>
    </main>
  );
}
