import { navLinks, siteMeta } from "../data/portfolio";
import { statusBar, statusHandle, navLink } from "../utils/classes";
import ThemeToggle from "./ThemeToggle";

export default function StatusBar() {
  return (
    <div className={statusBar}>
      <span>
        <span className={statusHandle}>{siteMeta.handle}</span>:~$
      </span>
      <div className="flex items-center">
        <nav className="hidden gap-[18px] min-[561px]:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={navLink}>
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </div>
  );
}
