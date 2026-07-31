import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import { personal, socials } from "@/data/portfolioData";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";

/** Story + profile card with quick stats. */
export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Engineer by degree, developer by obsession"
      description="A quick look at who I am and what I like to build."
    >
      <motion.div variants={stagger} {...reveal} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <motion.div variants={fadeUp} className="glass rounded-3xl p-7 sm:p-9">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            {personal.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {personal.highlights.map((item) => (
              <div key={item.label} className="rounded-2xl border border-border bg-glass p-4">
                <dt className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                  {item.label}
                </dt>
                {Array.isArray(item.value) ? (
                <dd className="mt-2 flex flex-wrap gap-2">
                  {item.value.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300 transition-all duration-300 hover:bg-cyan-500/20 hover:scale-105"
                    >
                      {role}
                    </span>
                  ))}
                </dd>
              ) : (
                <dd className="mt-1 font-display text-xl font-semibold">
                  {item.value}
                </dd>
              )}
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          variants={fadeUp}
          whileHover={{ y: -6 }}
          className="glass hover-glow rounded-3xl p-7 text-center sm:p-9"
        >
          <div className="bg-gradient-brand mx-auto grid size-24 place-items-center rounded-full">
            <span className="font-display text-2xl font-bold text-primary-foreground">KS</span>
          </div>
          <h3 className="mt-5 text-xl font-semibold">{personal.name}</h3>
          <p className="mt-1 text-sm text-secondary">ECE Undergraduate · MERN Developer</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <FiMapPin size={14} /> {personal.location}
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="mt-4 block truncate text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {personal.email}
          </a>
          <ul className="mt-6 flex justify-center gap-2.5">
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
      </motion.div>
    </Section>
  );
}