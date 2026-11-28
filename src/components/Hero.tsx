import type { HeroContent, SocialLinks } from "@/content/portfolio.types";
import ParticlesBackground from "./ParticlesBackground";

export default function Hero({ content, role, socialLinks }: {
  content: HeroContent;
  role: string;
  socialLinks: SocialLinks;
}) {
  return (
    <section className="portfolio-hero" aria-labelledby="portfolio-title">
      <ParticlesBackground />
      <div className="portfolio-intro">
        <p className="portfolio-role">{role}</p>
        <h1 id="portfolio-title">{content.heading}</h1>
        <p className="portfolio-summary">{content.subtitleLine2}</p>
        <div className="portfolio-actions">
          <a className="portfolio-primary" href="#projects">{content.projectsLabel} <span aria-hidden="true">↓</span></a>
          <a href="#about">{content.aboutLabel}</a>
        </div>
        <div className="portfolio-social">
          <a href={socialLinks.github}>GitHub</a>
          <a href={socialLinks.linkedin}>LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
