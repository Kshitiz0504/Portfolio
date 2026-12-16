import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Download, FolderGit2, GraduationCap, MapPin } from "lucide-react";
import { personal, socials } from "@/data/portfolioData";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";

const stats = [
  { icon: Code2, value: "400+", label: "DSA Problems" },
  { icon: FolderGit2, value: "10+", label: "Projects Built" },
  { icon: GraduationCap, value: "9.07", label: "CGPA" },
];

const interests = ["Software Engineering", "Full Stack Development", "Applied Machine Learning"];

const PHOTO_SRC = personal.photo ?? "/profile.jpg";
const RESUME_HREF = personal.resume ?? "/resume.pdf";
const DESIGNATION = "Software Developer | Full Stack & Applied ML";

function Avatar() {
  const [failed, setFailed] = useState(false);
  const initials = personal.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="bg-gradient-brand mx-auto size-20 rounded-full p-[2px] sm:size-24">
      <div className="grid size-full place-items-center overflow-hidden rounded-full bg-background">
        {failed ? (
          <span className="font-display text-2xl font-bold text-primary">{initials}</span>
        ) : (
          <img
            src={PHOTO_SRC}
            alt={`Portrait of ${personal.name}`}
            width={96}
            height={96}
            loading="lazy"
            onError={() => setFailed(true)}
            className="size-full object-cover"
          />
        )}
      </div>
    </div>
  );
}

/** Story + stats + interests (65%) beside an equal-height profile card (35%). */
export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title={
        <>
          <span className="block text-foreground">Engineering solutions.</span>
          <span className="bg-gradient-brand block bg-clip-text text-transparent">
            Exploring intelligence.
          </span>
        </>
      }
      description="A quick look at who I am and what I like to build."
    >
      {/* Negative top margin tightens the gap under the Section header */}
      <motion.div
        variants={stagger}
        {...reveal}
        className="-mt-4 grid gap-5 sm:-mt-6 lg:grid-cols-[65fr_35fr] lg:items-stretch lg:gap-6"
      >
        {/* ───────── Left column ───────── */}
        <motion.div
          variants={fadeUp}
          className="glass flex flex-col justify-center rounded-3xl border border-border/60 p-6 sm:p-7"
        >
          <div className="max-w-[68ch] space-y-3.5 text-[15px] leading-7 text-foreground/75 sm:text-base [&>p:first-child]:text-lg [&>p:first-child]:font-medium [&>p:first-child]:leading-8 [&>p:first-child]:text-foreground">
            {personal.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-5 grid grid-cols-3 gap-3">
            {stats.map(({ icon: StatIcon, value, label }) => (
              <div
                key={label}
                className="group flex flex-col items-start gap-2 rounded-xl border border-border/70 bg-glass px-3.5 py-3 transition-colors duration-300 hover:border-primary/40 sm:flex-row sm:items-center sm:gap-3 sm:px-4"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-blue-600/25 bg-blue-600/10 text-[#2563EB] dark:border-cyan-500/30 dark:bg-cyan-500/15 dark:text-cyan-300">
                  <StatIcon size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dd className="font-display text-xl leading-none font-semibold text-foreground">
                    {value}
                  </dd>
                  <dt className="mt-1 truncate text-xs text-foreground/70">{label}</dt>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border/60 pt-4">
            <span className="text-sm font-medium text-foreground">Areas of interest</span>
            <ul className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-sky-600/30 bg-sky-500/10 px-3 py-1 text-[13px] font-medium text-[#0369A1] transition-colors duration-300 hover:border-sky-600/50 hover:bg-sky-500/20 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-100 dark:hover:border-cyan-500/70 dark:hover:bg-cyan-500/25"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* ───────── Right column: profile card ───────── */}
        <motion.aside
          variants={fadeUp}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="glass flex flex-col items-center justify-center rounded-3xl border border-border/60 p-6 text-center transition-colors duration-300 hover:border-primary/40 sm:p-7"
        >
          <Avatar />

          <h3 className="mt-3 font-display text-xl font-semibold text-foreground">
            {personal.name}
          </h3>
          <p className="mx-auto mt-1 max-w-[30ch] text-sm leading-snug text-[#0F766E] dark:text-secondary">
            {DESIGNATION}
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-foreground/70">
            <MapPin size={14} aria-hidden="true" /> {personal.location}
          </p>

          <p className="mt-3 flex w-fit items-center gap-2 rounded-full border border-green-700/30 bg-green-600/10 px-3 py-1 text-xs font-medium text-[#15803D] dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Open to opportunities
          </p>

          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url}
                  target={social.icon === "mail" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={social.name}
                  className="grid size-9 place-items-center rounded-lg border border-border text-foreground/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Icon name={social.icon} size={16} />
                </a>
              </li>
            ))}
          </ul>

          <a
            href={RESUME_HREF}
            download
            className="bg-gradient-brand mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:hover:-translate-y-0.5"
          >
            <Download size={16} aria-hidden="true" />
            Download Resume
          </a>
        </motion.aside>
      </motion.div>
    </Section>
  );
}