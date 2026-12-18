"use client";
import { useState } from "react";
import { site } from "@/lib/content";

type Status = "idle" | "sending" | "ok" | "fail";

function Envelope({ ok }: { ok: boolean }) {
  return (
    <svg viewBox="0 0 240 150" width="240" height="150" aria-hidden>
      {ok && (<>
        <ellipse cx="62" cy="40" rx="14" ry="18" fill="#2b3239" /><path d="M62 58v50" stroke="#2b3239" />
        <ellipse cx="178" cy="34" rx="14" ry="18" fill="#b76080" /><path d="M178 52v56" stroke="#b76080" />
      </>)}
      <rect x="64" y="58" width="112" height="76" rx="8" fill="#b76080" />
      <rect x="82" y="30" width="76" height="62" rx="4" fill="#ecc9d6" />
      <path d="M92 46h56M92 56h56M92 66h56" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M64 70l56 38 56-38v54a8 8 0 0 1-8 8H72a8 8 0 0 1-8-8V70Z" fill="#a14e6c" />
      {ok ? (<><circle cx="170" cy="56" r="18" fill="#2fc5b3" /><path d="m161 56 7 7 12-13" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>)
          : (<><circle cx="170" cy="56" r="18" fill="#d83b3b" /><path d="m162 48 16 16M178 48l-16 16" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>)}
    </svg>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState<Record<string, string>>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const name = String(d.get("name") || "").trim();
    const email = String(d.get("email") || "").trim();
    const message = String(d.get("message") || "").trim();
    const er: Record<string, string> = {};
    if (!name) er.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(email)) er.email = "Please enter a valid email";
    if (!message) er.message = "Please enter your message";
    setErr(er);
    if (Object.keys(er).length) return;

    setStatus("sending");
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT; // mis. https://formspree.io/f/xxxx
    try {
      if (endpoint) {
        const r = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        if (!r.ok) throw new Error("bad status");
      } else {
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Message from " + name)}&body=${body}`;
      }
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("fail");
    }
  }

  return (
    <>
      <section id="contact" className="contact">
        <div className="c-left">
          <h2>Let’s Work Together</h2>
          <p>Have a project in mind or just want to say hi? Drop me a message — I’d love to hear from you.</p>
          <div className="c-imgs">
            {[1, 2, 3].map((n) => (<img key={n} src={`/figma/contact-${n}.png`} alt="" />))}
          </div>
        </div>
        <form className="c-form" onSubmit={submit} noValidate>
          <img className="c-char" src="/figma/contact-character.png" alt="" />
          <label>Name<input name="name" placeholder="Enter your name" aria-invalid={!!err.name} />{err.name && <small>{err.name}</small>}</label>
          <label>Email<input name="email" type="email" placeholder="Enter your email" aria-invalid={!!err.email} />{err.email && <small>{err.email}</small>}</label>
          <label>Message<textarea name="message" placeholder="Enter your message" rows={4} aria-invalid={!!err.message} />{err.message && <small>{err.message}</small>}</label>
          <button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Let’s Talk"}</button>
        </form>
      </section>

      {(status === "ok" || status === "fail") && (
        <div className="modal-bg" role="dialog" aria-modal="true" onClick={() => setStatus("idle")}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className={"modal-top " + status}><Envelope ok={status === "ok"} /></div>
            <div className="modal-body">
              <h3>{status === "ok" ? "Got Your Message!" : "Message Failed to Send"}</h3>
              <p>{status === "ok" ? "Really appreciate you reaching out. I’ll be in touch soon." : "Sorry about that. Please check your connection and try again."}</p>
              {status === "ok" ? (
                <a className="btn" href="#home" onClick={() => setStatus("idle")}>Back to Home</a>
              ) : (
                <button className="btn" onClick={() => setStatus("idle")}>Try Again</button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
