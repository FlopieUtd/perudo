// Text in blocks may use **bold**, [link text](/path) and {ace} for the Ace glyph.
export type Block = { p: string } | { ul: string[] };

export interface Section {
  heading?: string;
  blocks: Block[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArticleContent {
  title: string;
  description: string;
  h1: string;
  sections: Section[];
  faqHeading: string;
  faq: FaqItem[];
  playCta: string;
}
