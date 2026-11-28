import type { AboutContent } from "@/content/portfolio.types";

export default function About({ content }: { content: AboutContent }) {
  return (
    <section id="about">
      <h2>{content.heading}</h2>
      <p>{content.description}</p>
    </section>
  );
}
