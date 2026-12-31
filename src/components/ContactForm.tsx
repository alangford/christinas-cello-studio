import { useState, type FormEvent } from "react";
import { site } from "../content/site";

type Status = "idle" | "sending" | "sent" | "error" | "mailto";

const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!endpoint) {
      const subject = `Cello lessons: message from ${values.name}`;
      const body = `${values.message}\n\n${values.name}\n${values.email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={6} required />
      </div>
      <button className="button" type="submit" disabled={status === "sending"}>
        Send message
      </button>
      <p className="form__status" role="status" aria-live="polite">
        {status === "sent" && "Thank you. Your message has been sent."}
        {status === "mailto" && "Your email app should open with your message ready to send."}
        {status === "error" && `Your message didn't send. Email ${site.email} or call ${site.phone} instead.`}
      </p>
    </form>
  );
}
