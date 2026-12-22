import { Divider, List, Paragraph, Table } from "@lanekassen/ds-react";
import type { useMDXComponents } from "@mdx-js/react";
import { Markdown, Source } from "@storybook/addon-docs/blocks";
import { type ComponentProps, isValidElement, type ReactNode } from "react";
import { HeadingSelfLink, StorybookLink } from "./components";
import componentStyles from "./components.module.css";

type MDXComponents = ReturnType<typeof useMDXComponents>;

type SourceLanguage = ComponentProps<typeof Source>["language"];

const languageAliases: Record<string, string> = {
  console: "bash",
  sh: "bash",
  shell: "bash",
  js: "jsx",
  ts: "typescript",
};

/**
 * Renders fenced code blocks with <Source> instead of a <pre> wrapper. MDX gives
 * the code a `language-*` class, while <Markdown> gives it `lang-*`.
 */
const CodeBlock = ({ children }: { children?: ReactNode }) => {
  if (!isValidElement<{ className?: string; children?: ReactNode }>(children)) {
    return <pre>{children}</pre>;
  }
  const { className = "", children: code } = children.props;
  const language = className.replace(/^lang(uage)?-/, "");
  return (
    <Source
      code={String(code).replace(/\n$/, "")}
      language={(languageAliases[language] ?? language) as SourceLanguage}
    />
  );
};

export const mdxComponents = {
  h1: (props) => (
    <HeadingSelfLink
      {...props}
      level={1}
      className={componentStyles.heading}
      data-size="2xl"
    />
  ),
  h2: (props) => (
    <HeadingSelfLink
      {...props}
      level={2}
      className={componentStyles.heading}
      data-size="lg"
    />
  ),
  h3: (props) => (
    <HeadingSelfLink
      {...props}
      level={3}
      className={componentStyles.heading}
      data-size="md"
    />
  ),
  h4: (props) => (
    <HeadingSelfLink
      {...props}
      level={4}
      className={componentStyles.heading}
      data-size="sm"
    />
  ),
  ol: (props) => <List.Ordered {...props} className={componentStyles.list} />,
  ul: (props) => <List.Unordered {...props} className={componentStyles.list} />,
  p: (props) => (
    <Paragraph asChild>
      <p {...props} className={componentStyles.paragraph} />
    </Paragraph>
  ),
  table: (props) => (
    <Table
      {...props}
      data-color="neutral"
      border
      className={componentStyles.table}
    />
  ),
  hr: (props) => <Divider {...props} className={componentStyles.hr} />,
  // GitHub alerts (`> [!NOTE]`) are rendered by <Markdown> as blockquotes with a
  // `markdown-alert-*` class, which must be kept for the alert styling.
  blockquote: ({ className, ...props }) => (
    <blockquote {...props} className={className ?? componentStyles.ingress} />
  ),
  a: (props) => <StorybookLink {...props} className={componentStyles.link} />,
  pre: CodeBlock,
} satisfies MDXComponents;

const headingTags = ["h1", "h2", "h3", "h4"] as const;

/**
 * Storybook's <Markdown> block, styled like MDX docs pages.
 *
 * Use `headingOffset` when the Markdown is embedded below a heading on the
 * page, e.g. `headingOffset={1}` renders `#` as h2 and `##` as h3.
 */
export const DocsMarkdown = ({
  children,
  headingOffset = 0,
}: {
  children: string;
  headingOffset?: number;
}) => {
  const headings = Object.fromEntries(
    headingTags.map((tag, i) => [
      tag,
      mdxComponents[
        headingTags[Math.min(i + headingOffset, headingTags.length - 1)]
      ],
    ]),
  );
  return (
    <Markdown
      className="docs-markdown"
      options={{
        overrides: { ...mdxComponents, ...headings },
      }}
    >
      {children}
    </Markdown>
  );
};
