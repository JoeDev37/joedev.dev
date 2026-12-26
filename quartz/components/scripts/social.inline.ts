document.addEventListener("nav", () => {
  const button = document.querySelector<HTMLButtonElement>("[data-copy-discord]")
  const status = document.querySelector<HTMLElement>("[data-social-status]")
  if (!button || !status) return

  let timer: number | undefined
  const copyUsername = async () => {
    try {
      await navigator.clipboard.writeText("j0k3r._.7")
      status.textContent = "Discord username copied."
      button.dataset.copied = "true"
    } catch {
      status.textContent = "Discord username: j0k3r._.7"
      button.dataset.copied = "error"
    }
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      status.textContent = ""
      delete button.dataset.copied
    }, 4000)
  }
  button.addEventListener("click", copyUsername)
  window.addCleanup(() => {
    button.removeEventListener("click", copyUsername)
    window.clearTimeout(timer)
  })
})
