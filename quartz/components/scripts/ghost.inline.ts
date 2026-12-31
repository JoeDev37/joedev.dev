document.addEventListener("nav", () => {
  const stage = document.querySelector<HTMLElement>(".vault-stage")
  const ghost = stage?.querySelector<HTMLElement>(".vault-wander")
  const art = stage?.querySelector<HTMLElement>(".vault-scroll-art")
  if (!stage || !ghost || !art) return
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  let motion: Animation | undefined
  let disposed = false
  let x = 0, y = 0
  const random = (max: number) => Math.random() * Math.max(0, max)
  const move = () => {
    if (disposed || reduced.matches || art.dataset.open === "true") return
    const bounds = stage.getBoundingClientRect()
    const paper = art.getBoundingClientRect()
    const maxX = Math.max(0, stage.clientWidth - ghost.offsetWidth)
    const maxY = Math.max(0, stage.clientHeight - ghost.offsetHeight)
    let nx = x, ny = y
    for (let i = 0; i < 16; i++) {
      nx = random(maxX); ny = random(maxY)
      const gx = bounds.left + nx, gy = bounds.top + ny
      if (gx + ghost.offsetWidth < paper.left - 8 || gx > paper.right + 8 ||
        gy + ghost.offsetHeight < paper.top - 8 || gy > paper.bottom + 8) break
    }
    const mx = Math.max(0, Math.min(maxX, (x + nx) / 2 + (Math.random() - .5) * 55))
    const my = Math.max(0, Math.min(maxY, (y + ny) / 2 + (Math.random() - .5) * 55))
    const point = (a: number, b: number) => "translate3d(" + a + "px," + b + "px,0)"
    const duration = Math.max(1800, Math.min(8000, Math.hypot(nx - x, ny - y) * 22))
    motion = ghost.animate([
      { transform: point(x, y) }, { transform: point(mx, my), offset: .5 }, { transform: point(nx, ny) },
    ], { duration, easing: "ease-in-out", fill: "forwards" })
    const current = motion
    void current.finished.then(() => {
      if (disposed || motion !== current) return
      x = nx; y = ny
      ghost.style.transform = point(x, y)
      current.cancel()
      move()
    }).catch(() => {})
  }
  const reset = () => {
    motion?.cancel()
    motion = undefined
    x = stage.clientWidth * .06
    y = stage.clientHeight * .16
    ghost.style.transform = "translate3d(" + x + "px," + y + "px,0)"
    move()
  }
  const onToggle = () => {
    if (art.dataset.open === "true") motion?.pause()
    else if (motion && motion.playState === "paused") motion.play()
    else move()
  }
  const observer = new ResizeObserver(reset)
  observer.observe(stage)
  reduced.addEventListener("change", reset)
  art.addEventListener("vault-scroll-toggle", onToggle)
  reset()
  window.addCleanup(() => {
    disposed = true
    motion?.cancel()
    observer.disconnect()
    reduced.removeEventListener("change", reset)
    art.removeEventListener("vault-scroll-toggle", onToggle)
  })
})
