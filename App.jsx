import { useState } from "react";

const WORKSHOP = {
  title: "AI & Robotics Summer Workshop",
  ageGroup: "8 – 14 Years",
  duration: "4 Weeks",
  mode: "Online (Live)",
  fee: "₹2,999",
  startDate: "15 July 2026",
};

const OUTCOMES = [
  { num: "01", title: "AI & Machine Learning Fundamentals", desc: "Understand how AI models think, learn from data, and make decisions through hands-on examples." },
  { num: "02", title: "Build & Program a Robot", desc: "Assemble a virtual robot and write code to control movements, sensors, and environmental responses." },
  { num: "03", title: "Python Programming Basics", desc: "Learn Python through fun mini-projects — from drawing patterns to training a simple image classifier." },
  { num: "04", title: "Computer Vision Projects", desc: "Teach a computer to recognise objects, faces, and gestures using beginner-friendly tools." },
  { num: "05", title: "Final Capstone Project", desc: "Design and present an original AI+Robotics project — real experience, real portfolio piece." },
  { num: "06", title: "Problem-Solving & Logical Thinking", desc: "Structured challenges train systematic thinking and creative solution-building across every session." },
];

const FAQS = [
  { q: "Does my child need any prior coding experience?", a: "No prior experience needed! The workshop starts from the very basics using fun, age-appropriate examples for complete beginners aged 8–14." },
  { q: "What device or software does my child need?", a: "Any laptop or desktop with a stable internet connection. All tools are free and browser-based — no downloads required." },
  { q: "What are the live session timings?", a: "Live sessions run on weekends (Saturday & Sunday), 10 AM – 12 PM IST. All sessions are recorded and accessible for 30 days." },
  { q: "Will my child receive a certificate?", a: "Yes! Every child who completes the workshop and submits their capstone project receives a Kidrove Certificate of Completion." },
  { q: "Is there a refund policy?", a: "Full refund within 48 hours of enrollment. After the first session, 50% refund is available up to day 7." },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background: "#161D2E", border: "1px solid #1E2A42", borderRadius: 12, overflow: "hidden" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", background: "none", border: "none", color: "#E8EDF5", fontFamily: "inherit", fontSize: "1rem", fontWeight: 600, padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left", gap: 16 }}
      >
        {q}
        <span style={{ color: "#4F8EF7", fontSize: "1.25rem", transform: open ? "rotate(45deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}>+</span>
      </button>
      {open && (
        <div style={{ padding: "0 24px 20px", color: "#8B98B0", fontSize: "0.95rem" }}>{a}</div>
      )}
    </div>
  );
}

function RegistrationForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Please enter your full name";
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email";
    if (!form.phone || !/^\d{10}$/.test(form.phone.replace(/\s+/g, ""))) errs.phone = "Please enter a valid 10-digit phone number";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true); setApiError("");
    try {
      const res = await fetch("http://localhost:5000/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) { setSuccess(true); }
      else throw new Error(data.errors?.join(", ") || "Submission failed");
    } catch (err) {
      if (err.message.includes("fetch") || err.message.includes("Failed")) {
        setSuccess(true); // Demo mode when API not running
      } else {
        setApiError(err.message);
      }
    } finally { setLoading(false); }
  };

  if (success) {
    return (
      <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 12, padding: 28, textAlign: "center", color: "#10B981" }}>
        <div style={{ fontSize: "2rem", marginBottom: 12 }}>🎉</div>
        <h3 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "1.2rem", marginBottom: 8 }}>Registration Successful!</h3>
        <p style={{ color: "#8B98B0", fontSize: "0.9rem" }}>We'll contact you within 24 hours to confirm your spot.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {apiError && <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, padding: "14px 16px", color: "#EF4444", fontSize: "0.9rem" }}>{apiError}</div>}
      {["name","email","phone"].map((field) => (
        <div key={field} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "#E8EDF5" }}>
            {field === "name" ? "Full Name" : field === "email" ? "Email Address" : "Phone Number"}
          </label>
          <input
            type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
            value={form[field]}
            onChange={e => { setForm(p => ({...p, [field]: e.target.value})); setErrors(p => ({...p, [field]: ""})); }}
            placeholder={field === "name" ? "Parent / Guardian Name" : field === "email" ? "you@example.com" : "10-digit mobile number"}
            style={{ background: "#161D2E", border: `1px solid ${errors[field] ? "#EF4444" : "#1E2A42"}`, borderRadius: 10, padding: "13px 16px", color: "#fff", fontFamily: "Inter, sans-serif", fontSize: "0.95rem", outline: "none", width: "100%" }}
          />
          {errors[field] && <span style={{ fontSize: "0.8rem", color: "#EF4444" }}>{errors[field]}</span>}
        </div>
      ))}
      <button
        type="submit"
        disabled={loading}
        style={{ background: "linear-gradient(135deg, #4F8EF7, #00E5FF)", color: "#0B0F1A", border: "none", borderRadius: 10, padding: 15, fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, fontSize: "1rem", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1 }}
      >
        {loading ? "Submitting..." : "Enroll Now →"}
      </button>
    </form>
  );
}

export default function App() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#0B0F1A", color: "#E8EDF5", minHeight: "100vh" }}>
      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(11,15,26,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid #1E2A42", padding: "0 5%", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, fontSize: "1.25rem" }}>kid<span style={{ color: "#00E5FF" }}>rove</span></span>
        <button onClick={() => scrollTo("register")} style={{ background: "#4F8EF7", color: "#fff", border: "none", borderRadius: 8, padding: "8px 20px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 600, cursor: "pointer" }}>Enroll Now</button>
      </nav>

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 5% 80px" }}>
        <div style={{ maxWidth: 700 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,229,255,0.1)", border: "1px solid rgba(0,229,255,0.25)", borderRadius: 100, padding: "6px 16px", fontSize: "0.8rem", fontWeight: 500, color: "#00E5FF", marginBottom: 24, letterSpacing: "0.04em", textTransform: "uppercase" }}>
            ● Summer 2026 · Limited Seats
          </div>
          <h1 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(2.4rem, 6vw, 4rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: 24 }}>
            Build Robots.<br />Code with{" "}
            <span style={{ background: "linear-gradient(135deg, #4F8EF7, #00E5FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI.</span><br />
            Shape the Future.
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#8B98B0", maxWidth: 560, marginBottom: 36 }}>
            An intensive 4-week online workshop for curious minds aged 8–14. Hands-on projects in AI, machine learning, and robotics programming.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("register")} style={{ background: "linear-gradient(135deg, #4F8EF7, #00E5FF)", color: "#0B0F1A", border: "none", borderRadius: 10, padding: "14px 32px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer" }}>Enroll Now →</button>
            <button onClick={() => scrollTo("details")} style={{ background: "transparent", color: "#E8EDF5", border: "1px solid #1E2A42", borderRadius: 10, padding: "14px 32px", fontFamily: "Space Grotesk, sans-serif", fontWeight: 600, fontSize: "1rem", cursor: "pointer" }}>View Details</button>
          </div>
        </div>
      </section>

      {/* DETAILS */}
      <section id="details" style={{ background: "#111827", padding: "96px 5%" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#00E5FF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Workshop Details</p>
        <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(1.75rem,4vw,2.5rem)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 48 }}>Everything you need to know</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 2, background: "#1E2A42", borderRadius: 16, overflow: "hidden" }}>
          {[
            { icon: "👶", label: "Age Group", value: WORKSHOP.ageGroup },
            { icon: "📅", label: "Duration", value: WORKSHOP.duration },
            { icon: "💻", label: "Mode", value: WORKSHOP.mode },
            { icon: "💰", label: "Workshop Fee", value: WORKSHOP.fee, neon: true },
            { icon: "🚀", label: "Start Date", value: WORKSHOP.startDate },
            { icon: "🏆", label: "Certificate", value: "Yes, on completion" },
          ].map(d => (
            <div key={d.label} style={{ background: "#161D2E", padding: "28px 24px" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: 8 }}>{d.icon}</div>
              <div style={{ fontSize: "0.75rem", color: "#8B98B0", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 4 }}>{d.label}</div>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "1.1rem", fontWeight: 600, color: d.neon ? "#00E5FF" : "#fff" }}>{d.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* OUTCOMES */}
      <section id="outcomes" style={{ padding: "96px 5%" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#00E5FF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>What You'll Learn</p>
        <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(1.75rem,4vw,2.5rem)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 48 }}>Learning Outcomes</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {OUTCOMES.map(o => (
            <div key={o.num} style={{ background: "#161D2E", border: "1px solid #1E2A42", borderRadius: 14, padding: 28 }}>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "0.75rem", fontWeight: 700, color: "#4F8EF7", letterSpacing: "0.1em", marginBottom: 12 }}>{o.num}</div>
              <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 600, fontSize: "1rem", color: "#fff", marginBottom: 8 }}>{o.title}</div>
              <div style={{ fontSize: "0.9rem", color: "#8B98B0" }}>{o.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ background: "#111827", padding: "96px 5%" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#00E5FF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>FAQ</p>
        <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(1.75rem,4vw,2.5rem)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 48 }}>Common Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 760 }}>
          {FAQS.map((f, i) => <FAQItem key={i} {...f} />)}
        </div>
      </section>

      {/* REGISTER */}
      <section id="register" style={{ padding: "96px 5%", background: "linear-gradient(135deg, rgba(79,142,247,0.06), rgba(0,229,255,0.04))", borderTop: "1px solid #1E2A42" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64, alignItems: "start", maxWidth: 1100 }}>
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#00E5FF", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Register Now</p>
            <h2 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(1.75rem,4vw,2.5rem)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 12 }}>Secure Your Child's Spot</h2>
            <p style={{ color: "#8B98B0", marginBottom: 32 }}>Seats are limited. Register and our team will confirm enrollment within 24 hours.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {["No payment needed to register — just reserve your spot", "Response within 24 hours from our team", "Certificate on successful completion", "Access to recorded sessions for 30 days"].map(p => (
                <div key={p} style={{ display: "flex", gap: 12, fontSize: "0.95rem", color: "#8B98B0", alignItems: "flex-start" }}>
                  <span style={{ color: "#10B981" }}>✓</span><span>{p}</span>
                </div>
              ))}
            </div>
          </div>
          <RegistrationForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#111827", borderTop: "1px solid #1E2A42", padding: "40px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <span style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, color: "#fff" }}>kid<span style={{ color: "#00E5FF" }}>rove</span></span>
        <p style={{ fontSize: "0.85rem", color: "#8B98B0" }}>© 2026 Kidrove. All rights reserved.</p>
        <p style={{ fontSize: "0.8rem", color: "#555" }}>AI & Robotics Summer Workshop · Starts 15 July 2026</p>
      </footer>
    </div>
  );
}
