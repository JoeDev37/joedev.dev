import { readFile, writeFile, rename } from "node:fs/promises"

const source = "https://github.com/users/JoeDev37/contributions"
try {
  // --input permits testing against a saved public GitHub response.
  const args = process.argv.slice(2)
  const inputIndex = args.indexOf("--input")
  const jsonIndex = args.indexOf("--json")
  if (inputIndex !== -1 && !args[inputIndex + 1]) throw new Error("Missing input path")
  const input = inputIndex !== -1
    ? await readFile(args[inputIndex + 1], "utf8")
    : await fetch(source, { headers: { "User-Agent": "joedev-portfolio" }, signal: AbortSignal.timeout(20000) })
        .then(response => {
          if (!response.ok) throw new Error("GitHub request failed")
          return response.text()
        })
  const tips = new Map()
  for (const match of input.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g)) {
    const count = match[2].match(/^([\d,]+) contributions? on /)
    if (count) tips.set(match[1], Number(count[1].replaceAll(",", "")))
    else if (match[2].startsWith("No contributions on ")) tips.set(match[1], 0)
  }
  const days = []
  for (const match of input.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const tag = match[0]
    const id = tag.match(/\bid="([^"]+)"/)?.[1]
    const level = tag.match(/\bdata-level="([0-4])"/)?.[1]
    if (!id || level === undefined || !tips.has(id)) throw new Error("Unexpected calendar markup")
    days.push({ date: match[1], count: tips.get(id), level: Number(level) })
  }
  if (days.length < 350 || days.length > 380 || new Set(days.map(day => day.date)).size !== days.length) {
    throw new Error("Incomplete calendar")
  }
  days.sort((a, b) => a.date.localeCompare(b.date))
  const weeks = []
  for (const day of days) {
    const weekday = new Date(day.date + "T00:00:00Z").getUTCDay()
    if (!weeks.length || weekday === 0) weeks.push([])
    weeks.at(-1).push(day)
  }
  const snapshot = { updatedAt: new Date().toISOString(), weeks }
  if (jsonIndex !== -1) {
    if (!args[jsonIndex + 1]) throw new Error("Missing JSON output path")
    await writeFile(args[jsonIndex + 1], JSON.stringify(snapshot) + "\n")
    console.log(`Saved ${days.length} public GitHub calendar days.`)
  } else {
    const output = `export type ContributionDay = { date: string; count: number; level: number }
export type GitHubActivity = { updatedAt: string; weeks: ContributionDay[][] }
export const githubActivity: GitHubActivity | null = ${JSON.stringify(snapshot)}
`
    await writeFile("data/github-activity.ts.tmp", output)
    await rename("data/github-activity.ts.tmp", "data/github-activity.ts")
    console.log(`Saved ${days.length} public GitHub calendar days.`)
  }
} catch (error) {
  console.warn("GitHub calendar update failed; retaining the last successful snapshot.", error.message)
  process.exitCode = 1
}
