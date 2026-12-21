import Link from "next/link";
import type { ArticleContent, Block } from "../types/content";
import { RichText } from "./RichText";

interface ArticlePageProps {
  content: ArticleContent;
  lang: string;
  playHref: string;
  footer?: React.ReactNode;
}

const renderBlock = (block: Block, key: number) =>
  "p" in block ? (
    <p key={key} className="mb-[12px]">
      <RichText text={block.p} />
    </p>
  ) : (
    <ul key={key} className="mb-[12px] list-disc pl-[20px]">
      {block.ul.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );

export const ArticlePage = ({ content, lang, playHref, footer }: ArticlePageProps) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: content.faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main className="w-full h-full max-w-[480px] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <article className="flex-1 overflow-y-auto p-[12px] text-[14px]">
        <h1 className="text-[24px] mb-[12px] font-bold">{content.h1}</h1>
        {content.sections.map((section, index) => (
          <section key={section.heading ?? index}>
            {section.heading && (
              <h2 className="text-[20px] mb-[12px] font-bold">{section.heading}</h2>
            )}
            {section.blocks.map(renderBlock)}
          </section>
        ))}

        <h2 className="text-[20px] mb-[12px] font-bold">{content.faqHeading}</h2>
        {content.faq.map(({ question, answer }) => (
          <section key={question} className="mb-[12px]">
            <h3 className="text-[16px] font-bold">{question}</h3>
            <p>{answer}</p>
          </section>
        ))}
        {footer}
      </article>
      <div className="p-[12px]">
        <Link
          href={playHref}
          className="pulse block w-full text-center bg-white rounded-[4px] py-[14px] uppercase text-[18px] font-bold tracking-[4px]"
        >
          {content.playCta}
        </Link>
      </div>
    </main>
  );
};
