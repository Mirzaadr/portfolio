import type { HeroContent } from "@/content/portfolio.types";
import ParticlesBackground from "./ParticlesBackground";

export default function Hero({ content, brand }: {
  content: HeroContent;
  brand: string;
}) {
  return (
    <section className="portfolio-hero" aria-labelledby="portfolio-title">
      <header className="portfolio-header">
        <a href="#top">{brand}</a>
      </header>
      <ParticlesBackground />
      <div className="portfolio-intro">
        <h1 id="portfolio-title">{content.heading}</h1>
        <p className="portfolio-summary">{content.description}</p>
      </div>
      <div className="portfolio-hero-footer">
        <a className="portfolio-primary" href="#about">{content.aboutLabel} <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
