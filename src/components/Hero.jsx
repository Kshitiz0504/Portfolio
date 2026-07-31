import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import { personal, socials } from "@/data/portfolioData";
import { fadeUp, stagger } from "@/lib/motion";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import useTypingRoles from "@/hooks/useTypingRoles";

/** Above-the-fold introduction with a typing role animation. */
export default function Hero() {
  const typed = useTypingRoles(personal.roles);

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28 pb-20">
      <div className="section-shell">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.span
            variants={fadeUp}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-muted-foreground"
          >
            <span className="size-2 rounded-full bg-secondary" />
            Open to SDE, Frontend and Backend roles
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl"
          >
            Hi, I'm <span className="text-gradient">{personal.name}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-mono text-lg text-secondary sm:text-2xl"
            aria-live="polite"
          >
            {typed}
            <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-secondary align-middle">
              &nbsp;
            </span>
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
          >
            {personal.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects" size="lg">
              Explore My Work<FiArrowRight />
            </Button>
            <Button href={personal.resumeUrl} download variant="glass" size="lg">
              <FiDownload /> Download Resume
            </Button>
            <Button href="#contact" variant="outline" size="lg">
              <FiMail /> Contact Me
            </Button>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-10 flex items-center gap-3">
            {socials.map((social) => (
              <li key={social.name}>
                <motion.a
                  href={social.url}
                  target={social.icon === "mail" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={social.name}
                  whileHover={{ y: -4 }}
                  className="glass hover-glow grid size-11 place-items-center rounded-2xl text-muted-foreground hover:text-foreground"
                >
                  <Icon name={social.icon} />
                </motion.a>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}