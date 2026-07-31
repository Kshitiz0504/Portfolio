import { motion } from "framer-motion";
import { achievements } from "@/data/portfolioData";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";

/** Coding, hackathon, certification and leadership highlights. */
export default function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="Milestones along the way"
      description="Competitive programming, hackathons, certifications and leadership."
    >
      <motion.ul variants={stagger} {...reveal} className="grid gap-5 sm:grid-cols-2">
        {achievements.map((block) => (
          <motion.li
            key={block.group}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="glass hover-glow rounded-3xl p-6"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl border border-border bg-glass text-accent">
                <Icon name={block.icon} />
              </span>
              <h3 className="text-lg font-semibold">{block.group}</h3>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
              {block.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}