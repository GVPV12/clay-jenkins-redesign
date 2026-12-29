"use client";

import { useState, type FormEvent } from "react";
import { firm, nav, sentences } from "@/content/site";
import BlurText from "@/components/BlurText";
import { ArcBg } from "./Shaders";

type Field = "name" | "email" | "phone" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success";

function validate(data: FormData): Errors {
  const e: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const phone = String(data.get("phone") ?? "").replace(/\D/g, "");
  if (!name) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter an email address, like name@example.com.";
  if (phone.length !== 10 && !(phone.length === 11 && phone.startsWith("1")))
    e.phone = "Please enter a 10-digit phone number.";
  return e;
}

// The form never sends data anywhere (CLAUDE.md). Submitting validates,
// shows "sending" briefly, then explains that this is a demo.
export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = validate(new FormData(form));
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    window.setTimeout(() => setStatus("success"), 700);
  };

  const fieldProps = (f: Field) => ({
    id: `f-${f}`,
    name: f,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `f-${f}-err` : undefined,
    onChange: () => errors[f] && setErrors((x) => ({ ...x, [f]: undefined })),
  });
  const err = (f: Field) =>
    errors[f] ? (
      <p className="cf__err" id={`f-${f}-err`}>
        {errors[f]}
      </p>
    ) : null;

  return (
    <section id="contact" className="ct" aria-labelledby="contact-title">
      <div className="ct__crown" aria-hidden="true">
        <ArcBg />
      </div>
      <div className="ct__inner wrap">
        <div className="ct__head">
          <h2 id="contact-title" className="ct__title">
            <BlurText text={sentences.formTitle} animateBy="words" direction="top" delay={70} />
          </h2>
          <p className="ct__intro">{sentences.formIntro}</p>
        </div>

        <div className="ct__grid">
          {status === "success" ? (
            <div className="cf cf--done" role="status">
              <p className="cf__done">
                This is a design demo, so nothing was sent. To reach the firm, call {firm.phoneDisplay}.
              </p>
              <a className="btn btn-gold" href={firm.phoneHref}>
                Call {firm.phoneDisplay}
              </a>
            </div>
          ) : (
            <form className="cf" noValidate onSubmit={onSubmit} aria-busy={status === "sending"}>
              <div className="cf__row">
                <label htmlFor="f-name">Name</label>
                <input type="text" autoComplete="name" {...fieldProps("name")} />
                {err("name")}
              </div>
              <div className="cf__row">
                <label htmlFor="f-email">Email</label>
                <input type="email" autoComplete="email" inputMode="email" {...fieldProps("email")} />
                {err("email")}
              </div>
              <div className="cf__row">
                <label htmlFor="f-phone">Phone Number</label>
                <input type="tel" autoComplete="tel" inputMode="tel" {...fieldProps("phone")} />
                {err("phone")}
              </div>
              <div className="cf__row">
                <label htmlFor="f-message">How can we help you?</label>
                <textarea rows={4} autoComplete="off" {...fieldProps("message")} />
                {err("message")}
              </div>
              <button className="btn btn-gold cf__send" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send"}
              </button>
            </form>
          )}

          <aside className="ct__reach" aria-label="Call the firm">
            <a className="ct__phone" href={firm.phoneHref}>
              {firm.phoneDisplay}
            </a>
            <p className="ct__line">{firm.callLine}</p>
            <address className="ct__addr">
              {firm.address[0]}
              <br />
              {firm.address[1]}
            </address>
            <p className="ct__es">{firm.spanish}</p>
          </aside>
        </div>

        <footer className="ft">
          <img className="ft__logo" src="/firm/logo.webp" alt={firm.name} width={290} height={59} loading="lazy" />
          <div className="ft__bottom">
            <nav aria-label="Footer">
              <ul className="ft__links">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="ft__copy">
              {firm.copyright} · {firm.imageCredits}
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
