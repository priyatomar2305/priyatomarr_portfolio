import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const initialForm = { from_name: "", from_email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);
  const configured = Boolean(import.meta.env.VITE_EMAILJS_SERVICE_ID && import.meta.env.VITE_EMAILJS_TEMPLATE_ID && import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (status.message) setStatus({ type: "", message: "" });
  }

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    if (!configured) {
      setStatus({ type: "error", message: "The contact form is not configured yet. Please email me directly." });
      return;
    }
    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setStatus({ type: "success", message: "Your message was sent successfully. Thank you for reaching out!" });
      setForm(initialForm);
    } catch {
      setStatus({ type: "error", message: "Your message could not be sent. Please try again or email me directly." });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="page container">
      <SectionTitle eyebrow="Contact" title="Let's connect" description="Have an opportunity, a project idea or a question? Send me a message." />
      <div className="contact-layout">
        <div className="contact-details">
          <h2>Get in touch</h2>
          <a className="contact-method" href="mailto:tomarpriya2305@gmail.com"><Mail /><span><small>Email</small>tomarpriya2305@gmail.com</span></a>
          <a className="contact-method" href="https://www.linkedin.com/in/priya-tomar-51450622b/" target="_blank" rel="noreferrer"><Linkedin /><span><small>LinkedIn</small>Priya Tomar</span></a>
          <a className="contact-method" href="https://github.com/priyatomar2305" target="_blank" rel="noreferrer"><Github /><span><small>GitHub</small>priyatomar2305</span></a>
          <a className="resume-inline" href="/resume.pdf" download="Priya_Tomar_Resume.pdf">Download resume</a>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-row">
            <label>Your name<input name="from_name" value={form.from_name} onChange={update} required maxLength="100" autoComplete="name" /></label>
            <label>Email address<input name="from_email" type="email" value={form.from_email} onChange={update} required maxLength="150" autoComplete="email" /></label>
          </div>
          <label>Subject<input name="subject" value={form.subject} onChange={update} required maxLength="150" /></label>
          <label>Message<textarea name="message" value={form.message} onChange={update} required rows="6" maxLength="3000" /></label>
          <button className="button button-primary submit-button" type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send message"} <Send size={16} />
          </button>
          {status.message && <p className={`form-status ${status.type}`} role="status">{status.type === "success" ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}{status.message}</p>}
          {!configured && <p className="form-hint">Email delivery will be enabled after EmailJS is configured. You can contact me directly at tomarpriya2305@gmail.com.</p>}
        </form>
      </div>
    </div>
  );
}
