import type { Metadata } from "next";
import { ArticlePage } from "../../components/ArticlePage";
import { liarsDice } from "../../i18n/liarsDice";
import { ogImage } from "../../utils/ogImage";

const { title, description } = liarsDice;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/liars-dice" },
  openGraph: {
    type: "article",
    url: "https://peru.do/liars-dice",
    title,
    description,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

export default function LiarsDice() {
  return <ArticlePage content={liarsDice} lang="en" playHref="/" />;
}
