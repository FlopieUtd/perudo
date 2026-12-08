import type { Metadata } from "next";
import Link from "next/link";

// /perudo was the game's URL before the move to the root; old links and bookmarks still hit it.
// GitHub Pages can't send real redirects, and next/navigation's redirect() only fires after
// hydration in a static export, so a plain meta refresh does the job.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function LegacyPerudo() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/" />
      <Link href="/">Play Perudo</Link>
    </>
  );
}
