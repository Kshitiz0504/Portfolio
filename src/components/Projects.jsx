import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiList } from "react-icons/fi";
import { useState } from "react";
import { projects } from "@/data/portfolioData";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

/** Gradient thumbnail placeholder — swap for a real <img> when you have one. */
function ProjectThumb({ image, title }) {
  return (
    <div className="relative overflow-hidden rounded-2xl">
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

function ProjectCard({ project }) {
  const [showFeatures, setShowFeatures] = useState(false);

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      className="glass hover-glow group flex flex-col overflow-hidden rounded-3xl p-6"
    >
      <div className="overflow-hidden rounded-2xl">
        <motion.div whileHover={{ scale: 1.04 }} transition={{ duration: 0.5 }}>
          <ProjectThumb image={project.image} title={project.title} accent={project.accent} />
        </motion.div>
      </div>

      <h3 className="mt-6 text-2xl font-semibold">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.blurb}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
          >
            {tech}
          </li>
        ))}
      </ul>

      {showFeatures && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-5 space-y-2 overflow-hidden text-sm text-muted-foreground"
        >
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary" />
              {feature}
            </li>
          ))}
        </motion.ul>
      )}

      <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
        <Button href={project.github} target="_blank" rel="noreferrer" variant="glass" size="sm">
          <FiGithub /> GitHub
        </Button>
        <Button href={project.demo} target="_blank" rel="noreferrer" size="sm">
          <FiExternalLink /> Live Demo
        </Button>
        <Button
          as="button"
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowFeatures((value) => !value)}
          aria-expanded={showFeatures}
        >
          <FiList /> {showFeatures ? "Hide Features" : "Features"}
        </Button>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured work"
      title="Projects I'm proud of"
      description="Full stack products built end to end — from data model to deployed UI."
    >
      <motion.div variants={stagger} {...reveal} className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </motion.div>
    </Section>
  );
}