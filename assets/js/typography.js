// Wrap selected text without changing what readers copy or what links point to.
function typesetEssay(essay) {
  const marks = /(\b(?:AI|CEO|GDP|LLM)(?=s?\b)|(?<=\S)[—…](?=\S))/u
  for (const block of essay.querySelectorAll("p, li")) {
    if (block.closest("blockquote, .footnotes, .not-prose, figure")) continue
    for (const node of [...block.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue
      const parts = node.data.split(marks)
      if (parts.length === 1) continue
      node.replaceWith(
        ...parts.map((part, i) => {
          if (i % 2 === 0) return part
          const span = document.createElement("span")
          span.className = part.length === 1 ? "punctuation" : "initialism"
          span.textContent = part
          return span
        }),
      )
    }
  }
}

document.querySelectorAll(".essay").forEach(typesetEssay)
