import { useState } from "react";
import { profile } from "../data/portfolio.js";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio message from ${formData.get("name")}`,
    );
    const body = encodeURIComponent(
      `From: ${formData.get("name")} (${formData.get("email")})\n\n${formData.get("message")}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your message ready to send.");
  }

  return (
    <section className="section" id="contact">
      <div className="container contact-wrap">
        <div>
          <p className="eyebrow">04 / Contact</p>
          <h2>Have a good idea? Let&apos;s make it happen.</h2>
          <p>
            Whether you have a project in mind or just want to say hello, my
            inbox is open.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              {profile.email} <Arrow />
            </a>
            <a href={`tel:${profile.phone}`}>
              {profile.phone} <Arrow />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Arrow />
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer">
              LeetCode <Arrow />
            </a>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Name
              <input
                autoComplete="name"
                name="name"
                placeholder="Your name"
                required
              />
            </label>
            <label>
              Email
              <input
                autoComplete="email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
          </div>
          <label>
            Message
            <textarea
              name="message"
              placeholder="Tell me a little about your idea..."
              required
            />
          </label>
          {status && (
            <div className="form-status" role="status">
              {status}
            </div>
          )}
          <button className="button primary" type="submit">
            Compose message <Arrow />
          </button>
          <p className="form-note">
            This opens your email app; your message is never sent through this
            site.
          </p>
        </form>
      </div>
    </section>
  );
}
