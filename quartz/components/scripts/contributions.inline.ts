type CalendarSnapshot = {
  updatedAt: string
  weeks: { date: string; count: number; level: number }[][]
}

function isCalendarSnapshot(value: unknown): value is CalendarSnapshot {
  if (!value || typeof value !== "object") return false
  const snapshot = value as CalendarSnapshot
  if (typeof snapshot.updatedAt !== "string" || !Number.isFinite(Date.parse(snapshot.updatedAt)) ||
    !Array.isArray(snapshot.weeks) || snapshot.weeks.length < 50 || snapshot.weeks.length > 55) return false
  const days = snapshot.weeks.flat()
  return days.length >= 350 && days.length <= 380 && days.every(day =>
    day && typeof day.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
    Number.isFinite(Date.parse(day.date + "T00:00:00Z")) &&
    Number.isInteger(day.count) && day.count >= 0 &&
    Number.isInteger(day.level) && day.level >= 0 && day.level <= 4
  ) && snapshot.weeks.every(week => Array.isArray(week) && week.length > 0 && week.length <= 7)
}

document.addEventListener("nav", () => {
  const section = document.querySelector<HTMLElement>("[data-contributions]")
  const calendar = section?.querySelector<HTMLElement>(".calendar")
  const updated = section?.querySelector<HTMLElement>("[data-contributions-updated]")
  if (!section || !calendar || !updated) return

  let active = true
  let fetching = false
  const controller = new AbortController()
  const refresh = async () => {
    if (fetching || !active) return
    fetching = true
    try {
      const url = new URL("https://raw.githubusercontent.com/JoeDev37/joedev.dev/github-activity/github-activity.json")
      url.searchParams.set("v", String(Math.floor(Date.now() / 60000)))
      const response = await fetch(url, { signal: controller.signal, credentials: "omit" })
      if (!response.ok) return
      const snapshot: unknown = await response.json()
      if (!active || !isCalendarSnapshot(snapshot)) return

      const grid = document.createElement("div")
      grid.className = "contribution-grid"
      grid.style.gridTemplateColumns = `repeat(${snapshot.weeks.length}, minmax(0, 1fr))`
      let total = 0
      for (const week of snapshot.weeks) {
        const column = document.createElement("div")
        column.className = "contribution-week"
        for (const day of week) {
          const cell = document.createElement("span")
          cell.className = "contribution-day level-" + day.level
          cell.style.gridRow = String(new Date(day.date + "T00:00:00Z").getUTCDay() + 1)
          cell.title = day.date + " · " + day.count + " contributions"
          total += day.count
          column.append(cell)
        }
        grid.append(column)
      }
      calendar.replaceChildren(grid)
      calendar.setAttribute("aria-label", "GitHub contribution calendar, " + total + " contributions")
      updated.textContent = "Updated " + snapshot.updatedAt.slice(0, 10)
      updated.title = snapshot.updatedAt
    } catch {
      // Keep the build-time snapshot when the public feed is unavailable.
    } finally {
      fetching = false
    }
  }
  const onVisible = () => {
    if (document.visibilityState === "visible") void refresh()
  }
  void refresh()
  const timer = window.setInterval(onVisible, 15 * 60 * 1000)
  document.addEventListener("visibilitychange", onVisible)
  window.addCleanup(() => {
    active = false
    controller.abort()
    window.clearInterval(timer)
    document.removeEventListener("visibilitychange", onVisible)
  })
})
