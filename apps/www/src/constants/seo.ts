import type { DefaultSeoProps } from "next-seo/pages";

export const SEO: DefaultSeoProps = {
  title: "JSON Crack | 在线 JSON 可视化工具",
  description:
    "在浏览器里编辑、格式化和校验 JSON、CSV、YAML 与 XML，实时查看交互式关系图和树形结构。",
  themeColor: "#36393E",
  openGraph: {
    type: "website",
    images: [
      {
        url: "https://json.chenran71ran.cc/assets/jsoncrack.png",
        width: 1200,
        height: 627,
      },
    ],
  },
  twitter: {
    handle: "@jsoncrack",
    cardType: "summary_large_image",
  },
  additionalLinkTags: [
    {
      rel: "manifest",
      href: "/manifest.json",
    },
    {
      rel: "icon",
      href: "/favicon.ico",
      sizes: "48x48",
    },
  ],
};
