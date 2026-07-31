import { navLinks, personal, socials } from "@/data/portfolioData";
import Icon from "@/components/ui/Icon";

/** Simple, elegant closing footer. */
export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="section-shell flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-base font-semibold">
            <span className="text-gradient">{personal.name}</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            © {new Date().getFullYear()} · Built with React, Tailwind CSS & Framer Motion.
          </p>
        </div>

        <nav className="hidden gap-4 text-xs text-muted-foreground md:flex">
          {navLinks.slice(1, 5).map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <ul className="flex gap-2.5">
          {socials.map((social) => (
            <li key={social.name}>
              <a
                href={social.url}
                target={social.icon === "mail" ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={social.name}
                className="grid size-9 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon name={social.icon} size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}