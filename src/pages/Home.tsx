import { useEffect } from "react";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Projects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Tech from "@/components/Tech";
import portfolioJson from "@/content/portfolio.json";
import type { PortfolioContent } from "@/content/portfolio.types";
import "./Home.css";

const content: PortfolioContent = portfolioJson;

export default function Home() {
  useEffect(() => {
    document.title = content.documentTitle;
  }, []);

  return (
    <div className="portfolio" id="top">
      <div className="portfolio-shell">
        <header className="portfolio-header">
          <a href="#top">{content.navbar.brandName}</a>
        </header>
        <main>
          <Hero content={content.hero} role={content.navbar.brandTagline} socialLinks={content.socialLinks} />
          <div className="portfolio-layout">
            <Navbar />
            <div className="portfolio-sections">
              <About content={content.about} />
              <Experience content={content.experience} />
              <Tech content={content.tech} />
              <Projects content={content.projects} />
              <Contact content={content.contact} socialLinks={content.socialLinks} />
              <footer className="portfolio-footer">{content.footer}</footer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
