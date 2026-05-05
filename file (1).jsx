import Globe from "../components/Globe";

export default function HomePage() {
  return (
    <section className="hero fade-in">
      <Globe />
      <h1 style={{ color: "var(--gold)", fontSize: "3rem" }}>
        Live, Work, and Keep More of What You Earn in the UAE
      </h1>
      <p style={{ maxWidth: 700, margin: "20px auto", fontSize: "1.2rem" }}>
        We help Australians transition legally to UAE tax freedom through compliant residency,
        business formation, and global mobility strategy.
      </p>
      <a href="/contact" className="cta-btn">Plan My Move</a>
    </section>
  );
}
