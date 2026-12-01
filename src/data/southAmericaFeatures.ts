import type { MapFeaturePath } from './mapFeatures'
import {
  southAmericaGeoPathGenerator,
  southAmericaGeoToSvg,
} from './southAmericaProjection'

/** Andes crest line (north → south), simplified for worksheet-scale map. */
const ANDES_LINE: [number, number][] = [
  [-73.5, 11],
  [-74, 5],
  [-76, 0],
  [-78, -5],
  [-77, -10],
  [-72, -15],
  [-69, -20],
  [-69.5, -25],
  [-71, -30],
  [-71.5, -35],
  [-72, -40],
  [-73, -45],
  [-73.5, -50],
  [-71, -53],
]

/** Amazon main stem (west → east). */
const AMAZON_LINE: [number, number][] = [
  [-75, -4],
  [-70, -4],
  [-65, -4],
  [-60, -3],
  [-55, -2.5],
  [-52, -1.5],
  [-50, 0],
]

/** Atacama Desert outline (northern Chile). */
const ATACAMA_RING: [number, number][] = [
  [-71.5, -18],
  [-69.5, -18],
  [-68.5, -20],
  [-68.2, -22],
  [-68.5, -24],
  [-69.5, -26],
  [-71.2, -26],
  [-71.8, -24],
  [-71.8, -22],
  [-71.5, -20],
  [-71.5, -18],
]

/** Tierra del Fuego island group outline. */
const TIERRA_RING: [number, number][] = [
  [-72.5, -52.5],
  [-68, -52.5],
  [-65, -54],
  [-66, -55.5],
  [-70, -55.8],
  [-73, -54.5],
  [-72.5, -52.5],
]

function ringToPath(ring: [number, number][]): string {
  const feature = {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'Polygon' as const,
      coordinates: [ring.map(([lon, lat]) => [lon, lat])],
    },
  }
  return southAmericaGeoPathGenerator(feature) ?? ''
}

function lineToPath(line: [number, number][]): string {
  const parts = line.map(([lon, lat], i) => {
    const [x, y] = southAmericaGeoToSvg(lon, lat)
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`
  })
  return parts.join(' ')
}

export function getSouthAmericaFeaturePaths(): MapFeaturePath[] {
  const features: MapFeaturePath[] = [
    {
      regionId: 'andes-mountains',
      d: lineToPath(ANDES_LINE),
      kind: 'mountains',
      strokeWidth: 14,
    },
    {
      regionId: 'amazon-river',
      d: lineToPath(AMAZON_LINE),
      kind: 'river',
      strokeWidth: 12,
    },
    {
      regionId: 'atacama-desert',
      d: ringToPath(ATACAMA_RING),
      kind: 'desert',
    },
    {
      regionId: 'tierra-del-fuego',
      d: ringToPath(TIERRA_RING),
      kind: 'land',
    },
  ]
  return features.filter((f) => Boolean(f.d))
}
