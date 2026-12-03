import { jsPDF } from 'jspdf'
import { captureInvitation } from './exportPNG'

/**
 * The PDF is a single 8×10 inch page — the same 4:5 proportion as the canvas —
 * so the artwork fills the page with no cropping or letterboxing.
 */
export async function exportPDF(node, fileName) {
  const dataUrl = await captureInvitation(node)
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'in',
    format: [8, 10],
    compress: true,
  })
  pdf.addImage(dataUrl, 'PNG', 0, 0, 8, 10, undefined, 'FAST')
  pdf.save(fileName)
  return dataUrl
}
