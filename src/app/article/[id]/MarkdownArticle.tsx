import TerminalImage from "@/app/components/TerminalImage";
import ExcalidrawViewer from "@/app/components/ExcalidrawViewer";
import YouTube from "@/app/components/YouTube";
import { inDeadRegion, postImage, videoStill } from "@/lib/post-images";
import Link from "next/link";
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

/** In characters of markdown, about one phone screen under the title. */
const NEAR_THE_TOP = 600;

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
  // The first image that actually renders gets fetch priority, if it is near the
  // top and no banner already claims LCP. Derived from the source rather than
  // tracked while rendering, which would mutate render state.
  const firstImageSrc = hasBanner
    ? null
    : (() => {
        for (const m of content.matchAll(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/g)) {
          if (!inDeadRegion(m[1])) return m.index < NEAR_THE_TOP ? m[1] : null;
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
                  image={postImage(src)}
                  alt={props.alt}
                  className={props.className}
                  priority={src === firstImageSrc}
                />
              );
            },
            iframe: (props: { src?: string; title?: string }) => {
              const src = props.src ?? "";
              const id = new URL(src).pathname.split("/").pop() ?? "";
              return (
                <YouTube
                  id={id}
                  src={src}
                  title={props.title ?? "YouTube video"}
                  still={videoStill(id)}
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
            span: (
              props: React.HTMLAttributes<HTMLSpanElement> & { node?: unknown },
            ) => {
              const { node, ...rest } = props;
              void node;
              // Wide math scrolls sideways, so the keyboard has to reach it.
              return rest.className === "katex-display" ? (
                <span {...rest} role="group" aria-label="Equation" tabIndex={0} />
              ) : (
                <span {...rest} />
              );
            },
            p: "div",
            a: (
              props: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
                node?: unknown;
              },
            ) => {
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              const { node, ...rest } = props;
              if (rest.href?.startsWith("/")) return <Link {...rest} href={rest.href} />;
              if (rest.href?.startsWith("#")) return <a {...rest} />;
              return (
                <a {...rest} target="_blank" rel="noopener noreferrer">
                  {props.children}
                </a>
              );
            },
            excalidraw: (props: { src?: string; height?: string; start?: string }) => (
              <ExcalidrawViewer
                src={props.src}
                height={props.height}
                start={props.start}
              />
            ),
          } as Components
        }
      >
        {content}
      </Markdown>
    </div>
  );
}
