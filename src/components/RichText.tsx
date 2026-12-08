import Link from "next/link";

interface RichTextProps {
  text: string;
}

const TOKEN = /(\*\*[^*]+\*\*|\{ace\}|\[[^\]]+\]\([^)]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

// Renders the small markup used in content files: **bold**, [text](/path) and {ace}.
export const RichText = ({ text }: RichTextProps) => (
  <>
    {text.split(TOKEN).map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <b key={index}>{part.slice(2, -2)}</b>;
      }
      if (part === "{ace}") {
        return (
          <span key={index} className="text-[28px] leading-4 align-sub">
            𖦹
          </span>
        );
      }
      const link = part.match(LINK);
      if (link) {
        return (
          <Link key={index} href={link[2]} className="underline">
            {link[1]}
          </Link>
        );
      }
      return part;
    })}
  </>
);
