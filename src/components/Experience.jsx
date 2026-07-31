import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import { experience } from "@/data/portfolioData";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import Section from "@/components/ui/Section";

/** Vertical timeline of internships and training. */
export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked"
      description="Internship and hands-on training experience."
    >
      <motion.ol variants={stagger} {...reveal} className="relative ml-4 space-y-8">
        <span className="absolute top-2 -left-px h-full w-px bg-border" aria-hidden="true" />
        {experience.map((job) => (
          <motion.li key={job.role + job.company} variants={fadeUp} className="relative pl-8">
            <span className="bg-gradient-brand absolute top-6 -left-3 grid size-6 place-items-center rounded-full text-primary-foreground">
              <FiBriefcase size={12} />
            </span>
            <motion.div whileHover={{ y: -5 }} className="glass hover-glow rounded-3xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
              </div>
              <p className="mt-1 text-sm text-secondary">
                {job.company} · {job.location}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  );
}