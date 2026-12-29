import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import rehypeKatex from "rehype-katex";
import rehypePrism from "rehype-prism-plus";
import { sanitizeSchema, rehypeYoutubeOnly } from "@/lib/sanitize";
import MarkdownArticle from "./MarkdownArticle";
import "katex/dist/katex.min.css";

export default function ArticleBodyMath({
  content,
  hasBanner = false,
}: {
  content: string;
  hasBanner?: boolean;
}) {
  return (
    <MarkdownArticle
      content={content}
      hasBanner={hasBanner}
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[
        rehypeRaw,
        [rehypeSanitize, sanitizeSchema],
        rehypeYoutubeOnly,
        rehypeKatex,
        rehypePrism,
      ]}
    />
  );
}
