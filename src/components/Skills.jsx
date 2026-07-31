import { motion } from "framer-motion";
import { skills } from "@/data/portfolioData";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";

/** Animated skill cards grouped by category. */
export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The stack I build with"
      description="Tools I use daily to ship full stack products end to end."
    >
      <motion.ul
        variants={stagger}
        {...reveal}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map((group) => (
          <motion.li
            key={group.category}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="glass hover-glow rounded-3xl p-6"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl border border-border bg-glass text-primary">
                <Icon name={group.icon} />
              </span>
              <h3 className="text-lg font-semibold">{group.category}</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-glass px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-secondary hover:text-secondary"
                >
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