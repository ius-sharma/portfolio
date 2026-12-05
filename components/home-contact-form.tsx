"use client";

import { FormEvent, useState } from "react";

type FormState = { name: string; email: string; subject: string; message: string; website: string };

export default function HomeContactForm({ initialSubject = "Website project" }: { initialSubject?: string }) {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: initialSubject, message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [note, setNote] = useState("");

  const set = (key: keyof FormState) => (e: { target: { value: string } }) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setNote("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      let data: { message?: string } = {};
      try { data = JSON.parse(await res.text()); } catch { data = {}; }
      if (!res.ok) { setStatus("error"); setNote(data.message || "Your message did not send. Try again, or email me directly."); return; }
      setStatus("success");
      setNote(data.message || "Message sent. I reply within 24 to 48 hours.");
    } catch {
      setStatus("error");
      setNote("Network issue. Try again in a moment, or email me directly.");
    }
  };

  if (status === "success") {
    return (
      <div className="form-done" role="status">
        <p className="form-done__title">Thanks, {form.name.split(" ")[0] || "there"}</p>
        <p className="muted">{note}</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <label className="field">
        <span>Your name</span>
        <input required name="name" autoComplete="name" value={form.name} onChange={set("name")} />
      </label>
      <label className="field">
        <span>Email</span>
        <input required type="email" name="email" autoComplete="email" value={form.email} onChange={set("email")} />
      </label>
      <label className="field field--full">
        <span>What do you need</span>
        <input required name="subject" value={form.subject} onChange={set("subject")} />
      </label>
      <label className="field field--full">
        <span>About your shop</span>
        <textarea required name="message" rows={5} placeholder="What you sell, where you are, and any site you like" value={form.message} onChange={set("message")} />
      </label>
      <label className="visually-hidden" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={set("website")} />
      </label>
      <div className="form__foot field--full">
        <button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</button>
        {status === "error" && <p className="form__error" role="alert">{note}</p>}
      </div>
      <p className="form__note field--full">One message per browser every 24 hours, to keep spam out.</p>
    </form>
  );
}
