// Single source of truth for where the mark sits, shared by the mesh and the stage lights.
export function computeLayout(viewport, size) {
  const aspect = viewport.width / viewport.height
  const portrait = aspect < 0.9
  // Wide screens (>= ~2.2:1, the approved composition) stay height-limited, so nothing changes there.
  // Narrower landscape screens get a smaller, further-right mark so it never crowds the copy.
  const heightFraction = portrait ? 0.36 : 0.8
  const widthFraction = portrait ? 0.78 : 0.37
  const scale = Math.min((viewport.height * heightFraction) / size.y, (viewport.width * widthFraction) / size.x)
  const nudge = Math.min(0.09, Math.max(0, (1.9 - aspect) * 0.12))
  return {
    scale,
    portrait,
    x: portrait ? 0 : viewport.width * (0.13 + nudge),
    // Portrait: mark in the upper area, copy anchored to the bottom.
    y: portrait ? viewport.height * 0.28 : 0,
  }
}

// Mutable values shared between R3F components without React state (read every frame).
export const markMotion = {
  reveal: 1,
  cx: 0,
  cy: 0,
  scrollTarget: 0,
  scrollSmooth: 0,
}

export function detectLowQuality() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
}
