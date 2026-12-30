import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import rehypePrism from "rehype-prism-plus";
import { sanitizeSchema, rehypeYoutubeOnly } from "@/lib/sanitize";
import MarkdownArticle from "./MarkdownArticle";

export default function ArticleBody({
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
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[
        rehypeRaw,
        [rehypeSanitize, sanitizeSchema],
        rehypeYoutubeOnly,
        rehypePrism,
      ]}
    />
  );
}
