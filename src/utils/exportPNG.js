import { toPng } from 'html-to-image'
import { downloadDataUrl } from './download'
import { waitForAssets } from './waitForAssets'

const CAPTURE_OPTIONS = {
  pixelRatio: 2,
  cacheBust: true,
  backgroundColor: '#ffffff',
  width: 1080,
  height: 1350,
  style: {
    transform: 'none',
    margin: '0',
    borderRadius: '0',
    boxShadow: 'none',
  },
}

/** Shared capture used by both PNG and PDF so the two outputs always match. */
export async function captureInvitation(node) {
  if (!node) throw new Error('The invitation is not ready to export yet.')
  await waitForAssets(node)
  return toPng(node, CAPTURE_OPTIONS)
}

export async function exportPNG(node, fileName) {
  const dataUrl = await captureInvitation(node)
  downloadDataUrl(dataUrl, fileName)
  return dataUrl
}
