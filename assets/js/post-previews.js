function initPostPreviews() {
  const previews = new Map()
  for (const card of document.querySelectorAll(".post-preview")) {
    previews.set(card.href, card)
  }
  if (!previews.size) return

  let active
  let timer
  let pendingFocus

  function dismiss() {
    clearTimeout(timer)
    if (active) active.hidden = true
    active = null
    pendingFocus = null
  }

  function show(link, card, pointerX) {
    dismiss()
    const rect = link.getBoundingClientRect()
    if (rect.bottom < 0 || rect.top > window.innerHeight) return

    const gap = 12
    const above = rect.top
    const below = window.innerHeight - rect.bottom
    const available = Math.max(above, below) - 2 * gap
    card.hidden = false
    // On short screens keep the heading and trim the excerpt by whole lines.
    const excerpt = card.querySelector("p")
    if (excerpt) {
      excerpt.hidden = false
      excerpt.style.webkitLineClamp = ""
      if (card.offsetHeight > available) {
        const space = available - card.offsetHeight + excerpt.offsetHeight
        const lines = Math.floor(
          space / parseFloat(getComputedStyle(excerpt).lineHeight),
        )
        if (lines > 0) excerpt.style.webkitLineClamp = lines
        else excerpt.hidden = true
      }
    }
    const { width, height } = card.getBoundingClientRect()
    if (height > available) {
      card.hidden = true
      return
    }
    const flip = below < height + 2 * gap && above > below
    const top = flip ? rect.top - height - gap : rect.bottom + gap
    // Point to the adjacent line of a wrapped link, even if it ends mid-column.
    const lines = link.getClientRects()
    const edge = flip ? lines[0] : lines[lines.length - 1]
    const anchor =
      pointerX == null
        ? edge.left + edge.width / 2
        : Math.max(edge.left, Math.min(pointerX, edge.right))
    const left = Math.max(
      gap,
      Math.min(
        anchor - width / 2,
        document.documentElement.clientWidth - width - gap,
      ),
    )
    card.style.left = `${left}px`
    card.style.top = `${top}px`
    card.style.setProperty(
      "--pointer-x",
      `${Math.max(20, Math.min(width - 20, anchor - left))}px`,
    )
    card.classList.toggle("above", flip)
    active = card
  }

  // Allow the pointer to cross the gap between the link and its preview.
  function leave() {
    clearTimeout(timer)
    timer = setTimeout(dismiss, 180)
  }

  // Tabbing to a link can scroll it into view. Wait until its position settles.
  function settleFocus() {
    if (!pendingFocus) return dismiss()
    clearTimeout(timer)
    timer = setTimeout(pendingFocus, 90)
  }

  for (const link of document.querySelectorAll(".subhead a[href]")) {
    const card = previews.get(link.href)
    if (!card || link.origin !== location.origin) continue
    link.setAttribute("aria-describedby", card.id)
    link.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return
      if (active === card) return clearTimeout(timer)
      dismiss()
      timer = setTimeout(() => show(link, card, event.clientX), 300)
    })
    link.addEventListener("pointerleave", leave)
    link.addEventListener("focus", () => {
      if (!link.matches(":focus-visible")) return
      dismiss()
      pendingFocus = () => show(link, card)
      settleFocus()
    })
    link.addEventListener("blur", (event) => {
      // Pressing the card moves focus before the browser dispatches its click.
      if (event.relatedTarget !== card) dismiss()
    })
    link.addEventListener("click", dismiss)
  }
  for (const card of previews.values()) {
    card.addEventListener("pointerenter", () => clearTimeout(timer))
    card.addEventListener("pointerleave", leave)
    card.addEventListener("click", dismiss)
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") dismiss()
  })
  window.addEventListener("scroll", settleFocus, { passive: true })
  window.addEventListener("resize", dismiss)
  window.addEventListener("blur", dismiss)
}

initPostPreviews()
