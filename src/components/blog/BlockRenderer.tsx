import type { ContentBlock } from "@/content/blogs";
import { HeadingBlock } from "@/components/blog/blocks/HeadingBlock";
import { ParagraphBlock } from "@/components/blog/blocks/ParagraphBlock";
import { ImageBlock } from "@/components/blog/blocks/ImageBlock";
import { CodeBlock } from "@/components/blog/blocks/CodeBlock";
import { CtaBlock } from "@/components/blog/blocks/CtaBlock";
import { DividerBlock, SpacerBlock } from "@/components/blog/blocks/DividerBlock";
import { CalloutBlock } from "@/components/blog/blocks/CalloutBlock";
import { ListBlock } from "@/components/blog/blocks/ListBlock";
import { LinkEmbedBlock } from "@/components/blog/blocks/LinkEmbedBlock";
import { HtmlBlock } from "@/components/blog/blocks/HtmlBlock";

interface BlockRendererProps {
  blocks: ContentBlock[];
}

/**
 * Maps each block.type to its corresponding component.
 * To add a new block type: add a case here + create its component.
 */
export function BlockRenderer({ blocks }: BlockRendererProps) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <HeadingBlock
                key={index}
                text={block.text}
                level={block.level}
              />
            );

          case "paragraph":
            return <ParagraphBlock key={index} text={block.text} />;

          case "image":
            return (
              <ImageBlock
                key={index}
                src={block.src}
                alt={block.alt}
                caption={block.caption}
                width={block.width}
                height={block.height}
              />
            );

          case "code":
            return (
              <CodeBlock
                key={index}
                code={block.code}
                language={block.language}
                filename={block.filename}
              />
            );

          case "cta":
            return (
              <CtaBlock
                key={index}
                title={block.title}
                description={block.description}
                buttonText={block.buttonText}
                link={block.link}
              />
            );

          case "divider":
            return <DividerBlock key={index} />;

          case "spacer":
            return <SpacerBlock key={index} size={block.size} />;

          case "callout":
            return (
              <CalloutBlock
                key={index}
                text={block.text}
                variant={block.variant}
              />
            );

          case "list":
            return (
              <ListBlock
                key={index}
                items={block.items}
                ordered={block.ordered}
              />
            );

          case "link-embed":
            return (
              <LinkEmbedBlock
                key={index}
                url={block.url}
                title={block.title}
                description={block.description}
              />
            );

          case "html":
            return <HtmlBlock key={index} html={block.html} />;

          default:
            return null;
        }
      })}
    </>
  );
}
