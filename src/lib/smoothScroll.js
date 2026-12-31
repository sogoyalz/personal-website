// The one Lenis instance for the page. It is null when the visitor prefers
// reduced motion, and then every helper falls back to native scrolling.
let lenis = null

export function setSmoothScroll(instance) {
  lenis = instance
}

export function jumpTo(y) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
  else window.scrollTo(0, y)
}

export function glideTo(y) {
  if (lenis) lenis.scrollTo(y, { duration: 1.4, easing: (t) => 1 - (1 - t) ** 4 })
  else window.scrollTo(0, y)
}

export function lockScroll() {
  lenis?.stop()
  document.body.style.overflow = 'hidden'
}

export function unlockScroll() {
  document.body.style.overflow = ''
  lenis?.start()
}
