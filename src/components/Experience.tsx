import type { ExperienceContent } from "@/content/portfolio.types";

export default function Experience({ content }: { content: ExperienceContent }) {
  return (
    <section id="work">
      <h2>{content.heading}</h2>
      {content.items.map((item) => (
        <article className="portfolio-entry" key={item.company}>
          <p className="portfolio-date">{item.duration}</p>
          <div>
            <h3>{item.title} · {item.company}</h3>
            <p>{item.description.join(" ")}</p>
            <p className="portfolio-tags">{item.tech.join(" · ")}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
