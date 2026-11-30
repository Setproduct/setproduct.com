import type { MDXRemoteProps } from "next-mdx-remote";
import MDXImage from "./MDXImage";
import CodeBlock from "./CodeBlock";
import PublishBanner from "./PublishBanner";

export const blogMdxComponents: MDXRemoteProps["components"] = {
  // Written in a post as <PublishBanner /> on its own line.
  PublishBanner,
  pre: (props) => <CodeBlock {...props} />,
  img: (props) => {
    // The markdown title carries placement markers, optionally followed by a
    // free-form note: "float", "float-right", "float-left", "float 21:9".
    // Only the first token decides the wrap; the rest is documentation for
    // whoever maintains the post.
    //
    // A "1600x2000" token anywhere in the title supplies the real pixel size.
    // Markdown images cannot carry width/height attributes, so without it a
    // portrait or square asset would be laid out at the 1600x900 default
    // until it loads, then jump and reflow the text wrapped around it.
    const title = typeof props.title === "string" ? props.title : "";
    const marker = title.trim().split(/\s+/)[0] ?? "";
    const float =
      marker === "float" || marker === "float-right"
        ? "right"
        : marker === "float-left"
          ? "left"
          : undefined;
    const size = title.match(/(\d{2,5})x(\d{2,5})/);
    return (
      <MDXImage
        src={props.src}
        alt={props.alt ?? ""}
        float={float}
        width={
          typeof props.width === "string"
            ? parseInt(props.width, 10)
            : props.width ?? (size ? parseInt(size[1], 10) : undefined)
        }
        height={
          typeof props.height === "string"
            ? parseInt(props.height, 10)
            : props.height ?? (size ? parseInt(size[2], 10) : undefined)
        }
      />
    );
  },
  a: ({ href, children, ...props }) => {
    // Internal links stay in the same tab. Opening /blog or /freebies pages
    // in a new tab strands the reader in two copies of the same site.
    const isInternal = typeof href === "string" && (href.startsWith("/") || href.startsWith("#"));
    if (isInternal) {
      return <a href={href} {...props}>{children}</a>;
    }
    const isGumroad = href?.includes("gumroad.com");
    if (isGumroad) {
      // Gumroad overlay: gumroad.js intercepts clicks on plain gumroad.com
      // links (no target="_blank") and opens the product in an on-site popup.
      // Do NOT add the `gumroad-button` class — it replaces the link content
      // with Gumroad's own huge button widget and breaks the layout.
      return <a href={href} {...props}>{children}</a>;
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  },
  ul: (props) => <ul className="mb-2" {...props} />,
  li: (props) => (
    <li
      className="relative pl-[0.6em] before:absolute before:left-0 before:content-['•']"
      {...props}
    />
  ),
};
