import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FiCheckCircle, FiSend, FiMail } from "react-icons/fi";
import { useRef, useState } from "react";
import { emailjsConfig, personal, socials } from "@/data/portfolioData";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

const empty = { name: "", email: "", subject: "", message: "" };

/** Simple client-side validation (no extra dependency needed). */
function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (values.name.trim().length > 100) errors.name = "Name is too long.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (values.subject.trim().length < 3) errors.subject = "Add a short subject.";
  if (values.message.trim().length < 10) errors.message = "Message must be at least 10 characters.";
  if (values.message.trim().length > 1000) errors.message = "Message must be under 1000 characters.";
  return errors;
}

const fieldClass =
  "w-full rounded-2xl border border-border bg-glass px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

export default function Contact() {
  const formRef = useRef(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [feedback, setFeedback] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // EmailJS not configured yet → keep the UX graceful instead of crashing.
    if (emailjsConfig.serviceId.startsWith("YOUR_")) {
      setStatus("error");
      setFeedback("Add your EmailJS keys in src/data/portfolioData.js to enable sending.");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        { publicKey: emailjsConfig.publicKey },
      );
      setStatus("success");
      setFeedback("Thanks for reaching out — I'll reply within 24 hours.");
      setValues(empty);
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please email me directly instead.");
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      description="Have a role, project or idea in mind? Send me a message."
    >
      <motion.div variants={stagger} {...reveal} className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <motion.div variants={fadeUp} className="glass rounded-3xl p-7">
          <h3 className="text-xl font-semibold">Get in touch</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            I'm currently open to Software Engineer, Frontend, Full Stack and SDE Intern
            opportunities.
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-primary"
          >
            <FiMail /> {personal.email}
          </a>
          <ul className="mt-8 flex gap-2.5">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url}
                  target={social.icon === "mail" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={social.name}
                  className="grid size-10 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon name={social.icon} size={17} />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.form
          variants={fadeUp}
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="glass rounded-3xl p-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { name: "name", label: "Name", type: "text", placeholder: "Your name" },
              { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
            ].map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="mb-2 block text-xs text-muted-foreground">
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={values[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  maxLength={255}
                  className={fieldClass}
                />
                {errors[field.name] && (
                  <p className="mt-1.5 text-xs text-destructive">{errors[field.name]}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4">
            <label htmlFor="subject" className="mb-2 block text-xs text-muted-foreground">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={handleChange}
              placeholder="Frontend role at ..."
              maxLength={150}
              className={fieldClass}
            />
            {errors.subject && <p className="mt-1.5 text-xs text-destructive">{errors.subject}</p>}
          </div>

          <div className="mt-4">
            <label htmlFor="message" className="mb-2 block text-xs text-muted-foreground">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              placeholder="Tell me a bit about the opportunity..."
              maxLength={1000}
              className={`${fieldClass} resize-none`}
            />
            {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button as="button" type="submit" size="lg" disabled={status === "sending"}>
              <FiSend /> {status === "sending" ? "Sending..." : "Send Message"}
            </Button>
            {status === "success" && (
              <p className="inline-flex items-center gap-2 text-sm text-secondary">
                <FiCheckCircle /> {feedback}
              </p>
            )}
            {status === "error" && <p className="text-sm text-destructive">{feedback}</p>}
          </div>
        </motion.form>
      </motion.div>
    </Section>
  );
}