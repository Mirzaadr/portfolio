import { FileText, MessagesSquare, ReceiptText } from "lucide-react";
import type { ProjectsContent } from "@/content/portfolio.types";

const projectIllustrations = {
  "One Apps": ReceiptText,
  Taldio: MessagesSquare,
  eBrochure: FileText,
} as const;

export default function Projects({ content }: { content: ProjectsContent }) {
  return (
    <section id="projects">
      <h2>{content.heading}</h2>
      {content.items.map((item) => {
        const Illustration = projectIllustrations[item.title as keyof typeof projectIllustrations] ?? FileText;
        return (
          <article className="portfolio-project" key={item.title}>
            <Illustration aria-hidden="true" strokeWidth={1.25} />
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p className="portfolio-tags">{item.tech.join(" · ")}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
