const viewport = document.getElementById("viewport")

let scale = 1
let offsetX = 50
let offsetY = 50
let dragging = false
let lastX = 0
let lastY = 0

// largura e altura da imagem
const imgWidth = 908
const imgHeight = 675

function apply() {
  viewport.style.backgroundSize = `${scale * 100}%`
  viewport.style.backgroundPosition = `${offsetX}% ${offsetY}%`
}

function zoom(f) {
  // limita o zoom baseado no tamanho da imagem
  const minScale = Math.max(viewport.clientWidth / imgWidth, viewport.clientHeight / imgHeight)
  const maxScale = 3  // máximo 3x
  scale = Math.min(maxScale, Math.max(minScale, scale * f))
  apply()
}

function reset() {
  scale = Math.max(viewport.clientWidth / imgWidth, viewport.clientHeight / imgHeight)
  offsetX = 50
  offsetY = 50
  apply()
}

viewport.addEventListener("mousedown", e => {
  dragging = true
  lastX = e.clientX
  lastY = e.clientY
  viewport.classList.add("drag")
})

viewport.addEventListener("mouseup", () => {
  dragging = false
  viewport.classList.remove("drag")
})

viewport.addEventListener("mousemove", e => {
  if (!dragging) return
  offsetX -= (e.clientX - lastX) / 5
  offsetY -= (e.clientY - lastY) / 5
  lastX = e.clientX
  lastY = e.clientY
  apply()
})

viewport.addEventListener("wheel", e => {
  e.preventDefault()
  zoom(e.deltaY > 0 ? 1 / 1.1 : 1.1)
}, { passive: false })

reset()