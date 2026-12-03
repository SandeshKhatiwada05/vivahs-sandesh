import { lazy } from 'react'
import { DEFAULT_TEMPLATE_ID } from '../data/templates'

/**
 * Template implementations are split out of this file so that adding a new
 * design only touches three places: the design component, this registry and
 * the metadata in src/data/templates.js.
 *
 * Every template is a default-exported React component that accepts the same
 * props: { data, language }.
 */
const loaders = {
  marigold: () => import('./MarigoldTemplate'),
  royal: () => import('./RoyalMaroonTemplate'),
  garden: () => import('./GardenRoseTemplate'),
  crimson: () => import('./CrimsonGoldTemplate'),
  modern: () => import('./ModernTemplate'),
  mithila: () => import('./MithilaTemplate'),
}

export const TEMPLATE_COMPONENTS = Object.fromEntries(
  Object.entries(loaders).map(([id, loader]) => [id, lazy(loader)]),
)

export function getTemplateComponent(templateId) {
  return TEMPLATE_COMPONENTS[templateId] ?? TEMPLATE_COMPONENTS[DEFAULT_TEMPLATE_ID]
}

/** Warm the chunk for the current design before an export capture. */
export function preloadTemplate(templateId) {
  const loader = loaders[templateId]
  return loader ? loader() : Promise.resolve()
}
