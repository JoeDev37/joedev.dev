import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"
import * as Component from "./quartz/components"

const config: QuartzConfig = {
  configuration: {
    pageTitle: "joedev.dev",
    pageTitleSuffix: " | joedev.dev",
    enableSPA: true,
    enablePopovers: false,
    analytics: null,
    locale: "en-US",
    baseUrl: "joedev37.github.io/joedev.dev",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "created",

    theme: {
      fontOrigin: "local",
      cdnCaching: true,
      typography: { header: "Inter", body: "Inter", code: "Inter" },
      colors: {
        lightMode: {
          light: "#eff1f5", lightgray: "#ccd0da", gray: "#9ca0b0",
          darkgray: "#5c5f77", dark: "#4c4f69", secondary: "#8839ef",
          tertiary: "#1e66f5", highlight: "rgba(136,57,239,0.12)", textHighlight: "#ea76cb44",
        },
        darkMode: {
          light: "#1e1e2e", lightgray: "#313244", gray: "#6c7086",
          darkgray: "#a6adc8", dark: "#cdd6f4", secondary: "#cba6f7",
          tertiary: "#89b4fa", highlight: "rgba(203,166,247,0.12)", textHighlight: "#f5c2e744",
        },
      },
    },
  },

  plugins: {
    transformers: [
      Plugin.FrontMatter(),

      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),

      Plugin.SyntaxHighlighting({
        theme: {
          light: "catppuccin-latte",
          dark: "catppuccin-mocha",
        },
        keepBackground: false,
      }),

      Plugin.ObsidianFlavoredMarkdown({
        enableInHtmlEmbed: false,
      }),

      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({
        markdownLinkResolution: "shortest",
      }),
      Plugin.Description(),
      Plugin.Latex({
        renderEngine: "katex",
      }),
    ],

    filters: [
      Plugin.RemoveDrafts(),
      Plugin.ExplicitPublish(),
    ],

    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage({ pageBody: Component.Content() }),

      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: false,
      }),

      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
