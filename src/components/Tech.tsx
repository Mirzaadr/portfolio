import type { TechContent } from "@/content/portfolio.types";

export default function Tech({ content }: { content: TechContent }) {
  return (
    <section id="tech">
      <h2>{content.heading}</h2>
      <dl className="portfolio-technology">
        {content.groups.map((group) => (
          <div key={group.label}>
            <dt>{group.label}</dt>
            <dd>{group.items.map((item) => item.name).join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
