import type { HeroContent, SocialLinks } from "@/content/portfolio.types";
import ParticlesBackground from "./ParticlesBackground";

export default function Hero({ content, brand, role, socialLinks }: {
  content: HeroContent;
  brand: string;
  role: string;
  socialLinks: SocialLinks;
}) {
  return (
    <section className="portfolio-hero" aria-labelledby="portfolio-title">
      <header className="portfolio-header">
        <a href="#top">{brand}</a>
      </header>
      <ParticlesBackground />
      <div className="portfolio-intro">
        <p className="portfolio-role">{role}</p>
        <h1 id="portfolio-title">{content.heading}</h1>
        <p className="portfolio-summary">{content.subtitleLine2}</p>
        <div className="portfolio-actions">
          <a className="portfolio-primary" href="#projects">{content.projectsLabel} <span aria-hidden="true">↓</span></a>
        </div>
        <div className="portfolio-social">
          <a href={socialLinks.github}>GitHub</a>
          <a href={socialLinks.linkedin}>LinkedIn</a>
        </div>
      </div>
      <div className="portfolio-hero-footer">
        <a href="#about">{content.aboutLabel} <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
