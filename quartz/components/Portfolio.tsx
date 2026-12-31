import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { pathToRoot, resolveRelative, FullSlug } from "../util/path"
import { githubActivity } from "../../data/github-activity"
import Darkmode from "./Darkmode"
import { VaultScroll } from "./VaultScroll"
// @ts-ignore
import ghostScript from "./scripts/ghost.inline"
// @ts-ignore
import scrollScript from "./scripts/scroll.inline"
// @ts-ignore
import socialScript from "./scripts/social.inline"
// @ts-ignore
import contributionsScript from "./scripts/contributions.inline"
import { concatenateResources } from "../util/resources"

const sections = [
  { label: "Projects", slug: "projects", icon: "fa-code" },
  { label: "Phaser Projects", slug: "phaser", icon: "fa-gamepad" },
  { label: "Vault", slug: "vault", icon: "fa-book-open" },
]

function Icon({ name }: { name: string }) {
  return <i class={name} aria-hidden="true"></i>
}

const Navigation: QuartzComponent = ({ fileData }) => {
  const root = pathToRoot(fileData.slug!)
  const current = fileData.slug?.split("/")[0]
  return <nav class="portfolio-nav" aria-label="Main navigation">
    <a class="brand" href={root + "/"} aria-label="joedev.dev home">
      <img class="brand-mark" src={root + "/static/icon.png"} width="38" height="38" alt="" />
      <span>joedev<span class="brand-accent">.dev</span></span>
    </a>
    <div class="nav-links">{sections.map(section =>
      <a href={root + "/" + section.slug + "/"} aria-current={current === section.slug ? "page" : undefined}>
        <Icon name={"fa-solid " + section.icon} /> <span>{section.slug === "phaser" ? "Games" : section.label}</span>
      </a>)}<button type="button" class="darkmode theme-toggle" aria-label="Toggle light and dark theme" title="Toggle light and dark theme">
        <Icon name="fa-solid fa-sun theme-sun" /><Icon name="fa-solid fa-moon theme-moon" />
      </button></div>
  </nav>
}

Navigation.beforeDOMLoaded = Darkmode().beforeDOMLoaded

const Profile: QuartzComponent = () => <aside class="profile-card" aria-label="GitHub profile">
  <div class="profile-label"><Icon name="fa-brands fa-github" /> GITHUB PROFILE</div>
  <a class="profile-identity" href="https://github.com/JoeDev37">
    <img src="./static/icon.png" width="72" height="72" alt="JoeDev37's GitHub avatar" />
    <span><strong>JoeDev37</strong><small>View profile <Icon name="fa-solid fa-arrow-up-right-from-square" /></small></span>
  </a>
  <div class="social-links" aria-label="Social links">
    <a href="https://x.com/JoeDev_3_7" title="X" aria-label="X"><Icon name="fa-brands fa-x-twitter" /></a>
    <a href="https://www.instagram.com/joedev_3_7/" title="Instagram" aria-label="Instagram"><Icon name="fa-brands fa-instagram" /></a>
    <a href="https://t.me/JOKER_J777" title="Telegram" aria-label="Telegram"><Icon name="fa-brands fa-telegram" /></a>
    <button type="button" data-copy-discord title="Copy Discord username: j0k3r._.7" aria-label="Copy Discord username j0k3r._.7"><Icon name="fa-brands fa-discord" /></button>
    <a href="https://discord.gg/AJ9UgkWb3H" title="Discord server" aria-label="Discord server"><Icon name="fa-solid fa-users" /></a>
  </div>
  <span class="social-status" data-social-status role="status" aria-live="polite"></span>
</aside>

const Contributions: QuartzComponent = () => <section class="contributions" data-contributions aria-labelledby="contributions-title">
  <div class="section-heading">
    <div><div class="eyebrow"><Icon name="fa-brands fa-github" /> GITHUB</div><h2 id="contributions-title">Contributions</h2></div>
    <a class="subtle-link" href="https://github.com/JoeDev37">GitHub profile <Icon name="fa-solid fa-arrow-up-right-from-square" /></a>
  </div>
  {githubActivity ? <>
    <div class="calendar" role="img" aria-label={"GitHub contribution calendar, " + githubActivity.weeks.flat().reduce((sum, day) => sum + day.count, 0) + " contributions"}>
      <div class="contribution-grid" style={{ gridTemplateColumns: `repeat(${githubActivity.weeks.length}, minmax(0, 1fr))` }}>
        {githubActivity.weeks.map(week => <div class="contribution-week">{week.map(day =>
          <span class={"contribution-day level-" + day.level}
            style={{ gridRow: new Date(day.date + "T00:00:00Z").getUTCDay() + 1 }}
            title={day.date + " · " + day.count + " contributions"} />)}</div>)}
      </div>
    </div>
    <div class="calendar-caption"><span data-contributions-updated>Updated {githubActivity.updatedAt.slice(0, 10)}</span>
      <span class="legend">Less <i class="level-0"></i><i class="level-1"></i><i class="level-2"></i><i class="level-3"></i><i class="level-4"></i> More</span></div>
  </> : <p><a href="https://github.com/JoeDev37">View contributions on GitHub</a>.</p>}
</section>

const skillGroups = [
  { title: "Languages", skills: [{ name: "JavaScript", icon: "fa-brands fa-js" }, { name: "TypeScript", icon: "fa-solid fa-code" }] },
  { title: "Web technologies", skills: [{ name: "HTML", icon: "fa-brands fa-html5" }, { name: "CSS", icon: "fa-brands fa-css3-alt" }] },
  { title: "Frameworks", skills: [{ name: "Phaser", icon: "fa-solid fa-gamepad" }] },
  { title: "Development tools", skills: [{ name: "Git", icon: "fa-brands fa-git-alt" }, { name: "GitHub", icon: "fa-brands fa-github" }, { name: "npm", icon: "fa-brands fa-npm" }] },
  { title: "Technologies", skills: [{ name: "Node.js", icon: "fa-brands fa-node-js" }, { name: "Linux", icon: "fa-brands fa-linux" }] },
]

const Skills: QuartzComponent = () => <section class="skills-section" aria-labelledby="skills-title">
  <div class="eyebrow"><Icon name="fa-solid fa-layer-group" /> TOOLKIT</div><h2 id="skills-title">Skills & Tools</h2>
  <div class="skills-grid">{skillGroups.map(group => <div class="skill-group">
    <h3>{group.title}</h3><div class="skill-list">{group.skills.map(skill =>
      <span class="skill-chip"><Icon name={skill.icon} /> {skill.name}</span>)}</div>
  </div>)}</div>
</section>

const Home: QuartzComponent = (props) => {
  if (props.fileData.slug !== "index") return null
  return <div class="portfolio-home">
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="status-dot"></span> SOFTWARE DEVELOPER</div>
        <h1 class="hero-intro">A student of Computer Science, drawn to the art of software and game development, with a particular fondness for Linux and the open-source world.</h1>
        <p>Beyond the realm of programming, I find pleasure in philosophy, psychology, literature, and the quiet contemplation of a game of chess.</p>
        <div class="hero-actions"><a class="primary-action" href="./projects/"><Icon name="fa-solid fa-code" /> Explore projects</a>
          <a class="text-action" href="./phaser/">Explore games <Icon name="fa-solid fa-arrow-right" /></a></div>
      </div>
      <Profile {...props} />
    </section>
    <Skills {...props} />
    <Contributions {...props} />
  </div>
}

function localImage(root: string, value: unknown): string | undefined {
  return typeof value === "string" && /^[a-zA-Z0-9/_-]+\.(png|jpe?g|webp|svg)$/i.test(value)
    ? root + "/" + value : undefined
}

function httpsLink(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined
  try { const url = new URL(value); return url.protocol === "https:" ? url.href : undefined } catch { return undefined }
}

function ProjectLinks({ repository, packageUrl, title }: { repository: unknown; packageUrl: unknown; title: string }) {
  const repo = httpsLink(repository)
  const pkg = httpsLink(packageUrl)
  if (!repo && !pkg) return null
  return <div class="project-links" aria-label={title + " links"}>
    {repo && <a href={repo} title={title + " on GitHub"} aria-label={title + " on GitHub"}><Icon name="fa-brands fa-github" /></a>}
    {pkg && <a href={pkg} title={title + " on npm"} aria-label={title + " on npm"}><Icon name="fa-brands fa-npm" /></a>}
  </div>
}

const ProjectPresentation: QuartzComponent = ({ fileData }) => {
  if (!fileData.slug?.startsWith("projects/") || fileData.slug.endsWith("/index")) return null
  const matter = fileData.frontmatter
  return <ProjectLinks repository={matter?.repository} packageUrl={matter?.packageUrl} title={matter?.title ?? "Project"} />
}

const Collection: QuartzComponent = ({ fileData, allFiles }) => {
  const slug = fileData.slug ?? ""
  const section = sections.find(item => slug === item.slug + "/index")
  if (!section) return null
  const root = pathToRoot(slug as FullSlug)
  const entries = allFiles.filter(page => page.slug?.startsWith(section.slug + "/") &&
    page.slug !== slug && !page.slug.endsWith("/index") && page.frontmatter?.publish === true)
    .sort((a, b) => Number(a.frontmatter?.order ?? 999) - Number(b.frontmatter?.order ?? 999))
  return <section class={"collection collection-" + section.slug}>
    <div class="eyebrow"><Icon name={"fa-solid " + section.icon} /> COLLECTION</div>
    <h1>{section.label}</h1>
    {entries.length ? <div class="project-grid">{entries.map(page => {
      const matter = page.frontmatter
      const cover = localImage(root, matter?.cover)
      const repository = httpsLink(matter?.repository)
      const demo = httpsLink(matter?.demo)
      const technologies = Array.isArray(matter?.technologies) ? matter.technologies.filter(v => typeof v === "string") : []
      const href = resolveRelative(slug as FullSlug, page.slug!)
      return <article class="project-card">
        {section.slug === "phaser" ? <div class="game-art" aria-hidden="true">
          <Icon name={matter?.icon === "table-tennis" ? "fa-solid fa-table-tennis-paddle-ball" :
            matter?.icon === "cubes" ? "fa-solid fa-cubes" : "fa-solid fa-basket-shopping"} />
        </div> : cover ? <div class="card-art"><img src={cover} alt="" /></div> :
          <div class="project-symbol"><Icon name="fa-solid fa-terminal" /></div>}
        <div class="card-body"><h2><a href={href}>{matter?.title}</a></h2>
          {typeof matter?.description === "string" && <p>{matter.description}</p>}
          {technologies.length > 0 && <div class="tags">{technologies.map(tech =>
            <span><Icon name={tech === "JavaScript" ? "fa-brands fa-js" : "fa-solid fa-gamepad"} /> {tech}</span>)}</div>}
          {section.slug === "projects" && <ProjectLinks repository={matter?.repository} packageUrl={matter?.packageUrl} title={matter?.title ?? "Project"} />}
          {section.slug === "phaser" && <div class="card-actions">
            {repository && <a class="game-source-link" href={repository}><Icon name="fa-brands fa-github" /> View Source</a>}
            {demo && <a class="play-link" href={demo}><Icon name="fa-solid fa-play" /> Play Game</a>}
          </div>}
        </div>
      </article>
    })}</div> : section.slug === "vault" ? <VaultScroll root={root} /> : <div class="empty-state"><p>No entries listed yet.</p></div>}
  </section>
}

Collection.afterDOMLoaded = concatenateResources(scrollScript, ghostScript)

const GameDetails: QuartzComponent = ({ fileData }) => {
  if (!fileData.slug?.startsWith("phaser/") || fileData.slug.endsWith("/index")) return null
  const matter = fileData.frontmatter
  const technologies = Array.isArray(matter?.technologies) ? matter.technologies.filter(v => typeof v === "string") : []
  const repository = httpsLink(matter?.repository)
  const demo = httpsLink(matter?.demo)
  return <div class="game-details">
    {typeof matter?.description === "string" && <p>{matter.description}</p>}
    {technologies.length > 0 && <p>Technologies · {technologies.join(", ")}</p>}
    <div class="card-actions">
      {repository && <a class="game-source-link" href={repository}><Icon name="fa-brands fa-github" /> View Source</a>}
      {demo && <a class="play-link" href={demo}><Icon name="fa-solid fa-play" /> Play Game</a>}
    </div>
  </div>
}

Home.afterDOMLoaded = concatenateResources(socialScript, contributionsScript)

export const ProjectPresentationPage = (() => ProjectPresentation) satisfies QuartzComponentConstructor
export const NavigationBar = (() => Navigation) satisfies QuartzComponentConstructor
export const PortfolioHome = (() => Home) satisfies QuartzComponentConstructor
export const CollectionIntro = (() => Collection) satisfies QuartzComponentConstructor
export const GamePresentation = (() => GameDetails) satisfies QuartzComponentConstructor
