"use client";
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.target);
    const res = await fetch("[formspree.io](https://formspree.io/f/mayzxboy)", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    });
    if (res.ok) {
      setStatus("sent");
      e.target.reset();
    } else {
      setStatus("error");
    }
  };

  return (
    <main style={{ padding: "80px 60px", textAlign: "center" }}>
      <h2 style={{ color: "var(--gold)", fontSize: "2.2rem" }}>
        Speak to a UAE Tax Strategy Specialist
      </h2>
      <p>We’ll help you transition from Australia to the UAE smoothly and legally.</p>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: 500,
          margin: "40px auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}
      >
        <input type="text" name="name" placeholder="Your Name" required
          style={{ padding: "12px", borderRadius: "6px", border: "1px solid #555", background: "#3a3a3a", color: "#fff" }} />
        <input type="email" name="email" placeholder="Your Email" required
          style={{ padding: "12px", borderRadius: "6px", border: "1px solid #555", background: "#3a3a3a", color: "#fff" }} />
        <textarea name="message" rows="5" placeholder="Your Message" required
          style={{ padding: "12px", borderRadius: "6px", border: "1px solid #555", background: "#3a3a3a", color: "#fff" }}></textarea>

        <button type="submit" className="cta-btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "sent" && <p style={{ color: "var(--bright-green)" }}>✅ Message sent!</p>}
        {status === "error" && <p style={{ color: "var(--bright-red)" }}>❌ Failed — try again.</p>}
      </form>
    </main>
  );
}
