import type { Region } from './regions'

/** Level 6 — South America (teacher answer key, 20 items). */
export const southAmericaRegions: Region[] = [
  { id: 'central-america', name: 'Central America', type: 'region', geo: { lon: -87, lat: 14, radius: 5 } },
  { id: 'caribbean-south-america', name: 'Caribbean South America', type: 'region', geo: { lon: -70, lat: 7, radius: 7 } },
  { id: 'the-guianas', name: 'The Guianas', type: 'region', geo: { lon: -55, lat: 5, radius: 4 } },
  { id: 'andean-south-america', name: 'Andean South America', type: 'region', geo: { lon: -72, lat: -10, radius: 8 } },
  { id: 'brazil', name: 'Brazil', type: 'region', geo: { lon: -52, lat: -10, radius: 12 } },
  { id: 'southern-cone', name: 'Southern Cone', type: 'region', geo: { lon: -65, lat: -35, radius: 10 } },
  { id: 'galapagos-islands', name: 'The Galapagos Islands', type: 'region', geo: { lon: -90.5, lat: -0.5, radius: 3 } },
  { id: 'falkland-islands', name: 'The Falkland Islands', type: 'region', geo: { lon: -59, lat: -51.7, radius: 2.5 } },
  { id: 'tierra-del-fuego', name: 'Tierra del Fuego', type: 'region', geo: { lon: -69, lat: -54, radius: 2.8 } },
  { id: 'cape-horn', name: 'Cape Horn', type: 'region', geo: { lon: -67.3, lat: -55.9, radius: 2 } },
  { id: 'southern-ocean', name: 'Southern Ocean', type: 'ocean', geo: { lon: -60, lat: -60, radius: 10 } },
  { id: 'strait-of-magellan', name: 'Strait of Magellan', type: 'sea', geo: { lon: -71, lat: -53.5, radius: 2.5 } },
  { id: 'atlantic-ocean', name: 'Atlantic Ocean', type: 'ocean', geo: { lon: -30, lat: -20, radius: 12 } },
  { id: 'pacific-ocean', name: 'Pacific Ocean', type: 'ocean', geo: { lon: -90, lat: -20, radius: 12 } },
  { id: 'andes-mountains', name: 'Andes Mountains', type: 'region', geo: { lon: -72, lat: -20, radius: 10 } },
  { id: 'atacama-desert', name: 'Atacama Desert', type: 'region', geo: { lon: -69.5, lat: -23, radius: 4 } },
  { id: 'lake-titicaca', name: 'Lake Titicaca', type: 'sea', geo: { lon: -69.3, lat: -15.8, radius: 2 } },
  { id: 'amazon-river', name: 'Amazon River', type: 'region', geo: { lon: -60, lat: -3, radius: 8 } },
  { id: 'caribbean-sea', name: 'Caribbean Sea', type: 'sea', geo: { lon: -70, lat: 14, radius: 5 } },
  { id: 'panama-canal', name: 'Panama Canal', type: 'region', geo: { lon: -79.7, lat: 9.1, radius: 2.2 } },
]

export function getSouthAmericaRegionById(id: string): Region | undefined {
  return southAmericaRegions.find((r) => r.id === id)
}
