import type { ContactContent, SocialLinks } from "@/content/portfolio.types";

export default function Contact({ content, socialLinks }: {
  content: ContactContent;
  socialLinks: SocialLinks;
}) {
  return (
    <section id="contact">
      <h2>{content.heading}</h2>
      <p>{content.description}</p>
      <div className="portfolio-social">
        <a href={socialLinks.github}>GitHub</a>
        <a href={socialLinks.linkedin}>LinkedIn</a>
      </div>
    </section>
  );
}
