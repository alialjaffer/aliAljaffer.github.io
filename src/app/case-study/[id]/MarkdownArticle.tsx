import TerminalImage from "@/app/components/TerminalImage";
import ExcalidrawViewer from "@/app/components/ExcalidrawViewer";
import { displayVariant, inDeadRegion } from "@/lib/post-images";
import {
  isValidElement,
  type ComponentProps,
  type ReactNode,
} from "react";
import Markdown, { type Components } from "react-markdown";
import {
  headingSlug,
  headingSource,
  uniqueHeadingSlug,
} from "@/lib/heading";

type Plugins = ComponentProps<typeof Markdown>["rehypePlugins"];

type HastElement = {
  position?: { start?: { offset?: number }; end?: { offset?: number } };
};

function childrenToText(children: ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(childrenToText).join("");
  if (isValidElement(children)) {
    return childrenToText(
      (children.props as { children?: ReactNode }).children,
    );
  }
  return "";
}

/**
 * Heading ids come from the markdown source, not the rendered children: KaTeX
 * expands $x$ into glyphs plus a TeX annotation, which would not match the slug
 * the table of contents builds from the same source.
 */
function rawHeading(node: HastElement | undefined, source: string): string {
  const start = node?.position?.start?.offset;
  const end = node?.position?.end?.offset;
  if (typeof start !== "number" || typeof end !== "number") return "";
  return headingSource(source.slice(start, end));
}

interface MarkdownArticleProps {
  content: string;
  hasBanner?: boolean;
  remarkPlugins: Plugins;
  rehypePlugins: Plugins;
}

export default function MarkdownArticle({
  content,
  hasBanner = false,
  remarkPlugins,
  rehypePlugins,
}: MarkdownArticleProps) {
  // The first image that actually renders gets fetch priority, unless a top
  // banner already claims LCP. Derived from the source rather than tracked
  // while rendering, which would mutate render state.
  const firstImageSrc = hasBanner
    ? null
    : (() => {
        for (const m of content.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/g)) {
          if (!inDeadRegion(m[1])) return m[1];
        }
        return null;
      })();

  const slugCounts = new Map<string, number>();

  return (
    <div className="markdown-content">
      <Markdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins}
        components={
          {
            img: (
              props: React.ImgHTMLAttributes<HTMLImageElement> & {
                node?: unknown;
              },
            ) => {
              const src = props.src?.toString() ?? "";
              if (inDeadRegion(src)) return null;
              return (
                <TerminalImage
                  src={src}
                  displaySrc={displayVariant(src)}
                  alt={props.alt}
                  width={props.width}
                  height={props.height}
                  className={props.className}
                  priority={src === firstImageSrc}
                />
              );
            },
            h2: (props: { children?: ReactNode; node?: HastElement }) => {
              const raw = rawHeading(props.node, content);
              const text = raw ? raw : childrenToText(props.children);
              return (
                <h2 id={uniqueHeadingSlug(headingSlug(text), slugCounts)}>
                  {props.children}
                </h2>
              );
            },
            h3: (props: { children?: ReactNode; node?: HastElement }) => {
              const raw = rawHeading(props.node, content);
              const text = raw ? raw : childrenToText(props.children);
              return (
                <h3 id={uniqueHeadingSlug(headingSlug(text), slugCounts)}>
                  {props.children}
                </h3>
              );
            },
            h4: (props: { children?: ReactNode; node?: HastElement }) => {
              const raw = rawHeading(props.node, content);
              const text = raw ? raw : childrenToText(props.children);
              return (
                <h4 id={uniqueHeadingSlug(headingSlug(text), slugCounts)}>
                  {props.children}
                </h4>
              );
            },
            pre: (
              props: React.HTMLAttributes<HTMLPreElement> & { node?: unknown },
            ) => {
              const { node, ...rest } = props;
              void node;
              return <pre {...rest} tabIndex={0} />;
            },
            p: "div",
            a: (
              props: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
                node?: unknown;
              },
            ) => {
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              const { node, ...rest } = props;
              return (
                <a {...rest} target="_blank" rel="noopener noreferrer">
                  {props.children}
                </a>
              );
            },
            excalidraw: (props: { src?: string; height?: string }) => (
              <ExcalidrawViewer src={props.src} height={props.height} />
            ),
          } as Components
        }
      >
        {content}
      </Markdown>
    </div>
  );
}
