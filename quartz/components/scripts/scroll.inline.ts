document.addEventListener("nav", () => {
  const scroll = document.querySelector<HTMLElement>(".vault-scroll-art")
  const stage = scroll?.closest<HTMLElement>(".vault-stage")
  const collection = stage?.closest<HTMLElement>(".collection-vault")
  if (!scroll || !stage || !collection) return
  // Fit the fully unrolled artwork inside the viewport in both states.
  const fit = () => {
    const stageStyle = getComputedStyle(stage)
    const collectionStyle = getComputedStyle(collection)
    const pageTop = stage.getBoundingClientRect().top + window.scrollY
    const padding = parseFloat(stageStyle.paddingTop) + parseFloat(stageStyle.paddingBottom)
      + parseFloat(collectionStyle.paddingBottom)
    const available = Math.max(1, window.innerHeight - pageTop - padding - 8)
    stage.style.setProperty("--vault-available-height", available + "px")
  }
  fit()
  window.addEventListener("resize", fit)
  void document.fonts.ready.then(() => { if (stage.isConnected) fit() })
  const setOpen = (open: boolean) => {
    scroll.dataset.open = String(open)
    scroll.setAttribute("aria-expanded", String(open))
    scroll.setAttribute("aria-label", open ? "Roll up the scroll. Soon." : "Unroll the scroll")
    scroll.dispatchEvent(new Event("vault-scroll-toggle"))
  }
  const click = (event: MouseEvent) => {
    if (scroll.dataset.open !== "true" && !(event.target as Element).closest(".vault-scroll-top")) return
    setOpen(scroll.dataset.open !== "true")
  }
  const key = (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      setOpen(scroll.dataset.open !== "true")
    } else if (event.key === "Escape" && scroll.dataset.open === "true") {
      event.preventDefault()
      setOpen(false)
    }
  }
  scroll.addEventListener("click", click)
  scroll.addEventListener("keydown", key)
  window.addCleanup(() => {
    window.removeEventListener("resize", fit)
    scroll.removeEventListener("click", click)
    scroll.removeEventListener("keydown", key)
  })
})
