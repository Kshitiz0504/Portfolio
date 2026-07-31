import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { codingProfiles } from "@/data/portfolioData";
import { fadeUp, reveal, stagger } from "@/lib/motion";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";

/** Animated cards linking out to competitive programming profiles. */
export default function CodingProfiles() {
  return (
    <Section
      id="profiles"
      eyebrow="Coding profiles"
      title="Where I practice"
      description="Links and stats are placeholders — update them in portfolioData.js."
    >
      <motion.ul
        variants={stagger}
        {...reveal}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {codingProfiles.map((profile) => (
          <motion.li key={profile.platform} variants={fadeUp}>
            <motion.a
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -8 }}
              className="glass hover-glow group flex h-full flex-col rounded-3xl p-6"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-2xl border border-border bg-glass text-primary">
                  <Icon name={profile.icon} />
                </span>
                <FiArrowUpRight
                  className="text-muted-foreground transition-colors group-hover:text-primary"
                  size={18}
                />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{profile.platform}</h3>
              <p className="font-mono text-xs text-muted-foreground">{profile.handle}</p>
              <dl className="mt-5 grid grid-cols-2 gap-3">
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <dd className="font-display text-lg font-semibold text-secondary">
                      {stat.value}
                    </dd>
                    <dt className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </motion.a>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}