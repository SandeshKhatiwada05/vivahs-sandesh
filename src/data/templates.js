/**
 * Template metadata lives here. The React implementation is resolved lazily
 * in src/templates/registry.js, so adding a seventh design is a three-step job:
 *   1. create src/templates/NewTemplate.jsx
 *   2. register it in src/templates/registry.js
 *   3. add its metadata to this array
 */
export const TEMPLATES = [
  {
    id: 'marigold',
    name: 'Marigold & Chibi',
    nepaliName: 'मरिगोल्डको माया',
    tagline: 'Sunlit garlands, playful hearts',
    description:
      'A soft ivory invitation framed with hand-painted marigolds, leafy vines and an illustrated Nepali couple — warm, joyful and made for sharing.',
    category: 'botanical',
    categoryLabel: 'Botanical',
    palette: ['#FBF3E6', '#D8972F', '#B3283B', '#506B3A'],
    accent: '#B3283B',
    numeral: '01',
    bestFor: 'Day weddings & intimate ceremonies',
  },
  {
    id: 'royal',
    name: 'Royal Maroon',
    nepaliName: 'शाही मरुन',
    tagline: 'Temple bells & heirloom gold',
    description:
      'Deep maroon, gilded typography and a traditional Nepali couple beneath hanging temple bells. Quietly regal, unmistakably ceremonial.',
    category: 'traditional',
    categoryLabel: 'Traditional',
    palette: ['#3A1118', '#D9B36A', '#F7E9C9', '#9D2933'],
    accent: '#D9B36A',
    numeral: '02',
    bestFor: 'Formal baraat & evening weddings',
  },
  {
    id: 'garden',
    name: 'Garden Rose',
    nepaliName: 'गुलाबको बगैंचा',
    tagline: 'A mandap under open skies',
    description:
      'A storybook garden of blue skies, roses and a rustic wooden mandap, with separate wedding and reception details and Devanagari warmth.',
    category: 'botanical',
    categoryLabel: 'Botanical',
    palette: ['#BFE3EC', '#7A2E35', '#E7A7AE', '#7C8D63'],
    accent: '#7A2E35',
    numeral: '03',
    bestFor: 'Outdoor & daytime celebrations',
  },
  {
    id: 'crimson',
    name: 'Crimson & Gold',
    nepaliName: 'सिन्दूर र सुन',
    tagline: 'Filigree, blessings & clasped hands',
    description:
      'A classic crimson card with golden filigree, a Ganesha blessing and a finely drawn clasped-hands motif. Heritage in every line.',
    category: 'traditional',
    categoryLabel: 'Traditional',
    palette: ['#7C0607', '#E6C98F', '#F7E8C3', '#B23A2B'],
    accent: '#E6C98F',
    numeral: '04',
    bestFor: 'Traditional Hindu ceremonies',
  },
  {
    id: 'modern',
    name: 'Modern Nepali',
    nepaliName: 'आधुनिक नेपाली',
    tagline: 'An editorial love letter',
    description:
      'An ivory and burgundy composition with confident serif typography, fine botanical linework and a clean editorial grid. Understated, contemporary luxury.',
    category: 'modern',
    categoryLabel: 'Modern',
    palette: ['#FBF7F0', '#6E1524', '#C69C6D', '#D9C9B8'],
    accent: '#6E1524',
    numeral: '05',
    bestFor: 'City weddings & design-led couples',
  },
  {
    id: 'mithila',
    name: 'Mithila Heritage',
    nepaliName: 'मिथिला परम्परा',
    tagline: 'Folk art for a sacred beginning',
    description:
      'Mithila-inspired kohbar geometry, parrots, lotuses and hand-painted borders in ochre, indigo and terracotta. A living folk tradition, reimagined.',
    category: 'folk',
    categoryLabel: 'Folk Art',
    palette: ['#F3E3C3', '#A9362A', '#1F3A5F', '#D9A441'],
    accent: '#A9362A',
    numeral: '06',
    bestFor: 'Mithila & Maithili families',
  },
]

export const TEMPLATE_CATEGORIES = [
  { id: 'all', label: 'All designs' },
  { id: 'traditional', label: 'Traditional' },
  { id: 'botanical', label: 'Botanical' },
  { id: 'modern', label: 'Modern' },
  { id: 'folk', label: 'Folk Art' },
]

export const getTemplate = (id) => TEMPLATES.find((template) => template.id === id) ?? TEMPLATES[0]

export const DEFAULT_TEMPLATE_ID = TEMPLATES[0].id
