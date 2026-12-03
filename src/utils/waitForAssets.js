const FONT_SPECS = [
  '400 16px "Marcellus"',
  '400 16px "Great Vibes"',
  '400 16px "Cormorant Garamond"',
  '500 16px "Cormorant Garamond"',
  '600 16px "Cormorant Garamond"',
  '400 16px "Noto Serif Devanagari"',
  '500 16px "Noto Serif Devanagari"',
  '600 16px "Noto Serif Devanagari"',
  '700 16px "Noto Serif Devanagari"',
  '400 16px "Noto Sans Devanagari"',
  '500 16px "Noto Sans Devanagari"',
  '600 16px "Noto Sans Devanagari"',
  '700 16px "Noto Sans Devanagari"',
]

const nextFrame = () =>
  new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve))
  })

/**
 * Export captures must not run against a half-painted page. This waits for the
 * bundled webfonts, any <img> elements inside the node, and two paint frames.
 */
export async function waitForAssets(node) {
  if (typeof document === 'undefined') return

  if (document.fonts?.load) {
    await Promise.allSettled(FONT_SPECS.map((spec) => document.fonts.load(spec)))
  }
  if (document.fonts?.ready) {
    await document.fonts.ready
  }

  if (node) {
    const images = Array.from(node.querySelectorAll('img'))
    await Promise.allSettled(
      images.map((image) => {
        if (image.complete) return Promise.resolve()
        return new Promise((resolve) => {
          image.addEventListener('load', resolve, { once: true })
          image.addEventListener('error', resolve, { once: true })
        })
      }),
    )
  }

  await nextFrame()
}
