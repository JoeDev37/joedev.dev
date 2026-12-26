import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { NavigationBar, PortfolioHome, CollectionIntro, GamePresentation, ProjectPresentationPage } from "./quartz/components/Portfolio"

const detailOnly = Component.ConditionalRender({
  component: Component.ArticleTitle(),
  condition: ({ fileData }) => !["index", "projects/index", "phaser/index", "vault/index"].includes(fileData.slug ?? ""),
})

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [NavigationBar()],
  afterBody: [],
  footer: () => null,
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [PortfolioHome(), detailOnly, ProjectPresentationPage(), GamePresentation()],
  left: [],
  right: [],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [CollectionIntro(), detailOnly],
  left: [],
  right: [],
}
