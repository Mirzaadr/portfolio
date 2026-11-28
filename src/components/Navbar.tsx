import { useEffect, useState } from "react";

const sections = [
  ["about", "About"],
  ["work", "Experience"],
  ["tech", "Tech Stack"],
  ["projects", "Projects"],
  ["contact", "Contact"],
] as const;

export default function Navbar() {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const update = () => {
      const threshold = Math.min(160, window.innerHeight / 3);
      const reachedBottom = window.scrollY > 0 &&
        Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      if (reachedBottom) {
        setActive("contact");
        return;
      }
      let next: string = "about";
      for (const [id] of sections) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold) next = id;
      }
      setActive(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav className="portfolio-index" aria-label="Portfolio sections">
      <ul>
        {sections.map(([id, label]) => (
          <li key={id}><a href={`#${id}`} aria-current={id === active ? "location" : undefined}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
