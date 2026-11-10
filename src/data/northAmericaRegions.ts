import type { Region } from './regions'

/** Level 5 — North America (teacher answer key, 20 items). */
export const northAmericaRegions: Region[] = [
  { id: 'pacific-ocean', name: 'Pacific Ocean', type: 'ocean', geo: { lon: -145, lat: 30, radius: 14 } },
  { id: 'bering-sea', name: 'Bering Sea', type: 'sea', geo: { lon: -175, lat: 58, radius: 6 } },
  { id: 'arctic-ocean', name: 'Arctic Ocean', type: 'ocean', geo: { lon: -120, lat: 75, radius: 10 } },
  { id: 'gulf-of-alaska', name: 'Gulf of Alaska', type: 'sea', geo: { lon: -145, lat: 58, radius: 5 } },
  { id: 'canada', name: 'Canada', type: 'region', geo: { lon: -100, lat: 60, radius: 14 } },
  { id: 'hudson-bay', name: 'Hudson Bay', type: 'sea', geo: { lon: -85, lat: 60, radius: 5 } },
  { id: 'great-lakes', name: 'Great Lakes', type: 'sea', geo: { lon: -84, lat: 45, radius: 4 } },
  { id: 'united-states', name: 'United States', type: 'region', geo: { lon: -98, lat: 39, radius: 12 } },
  { id: 'mexico', name: 'Mexico', type: 'region', geo: { lon: -102, lat: 24, radius: 7 } },
  { id: 'gulf-of-mexico', name: 'Gulf of Mexico', type: 'sea', geo: { lon: -90, lat: 25, radius: 5 } },
  { id: 'central-america', name: 'Central America', type: 'region', geo: { lon: -87, lat: 14, radius: 5 } },
  { id: 'panama-canal', name: 'Panama Canal', type: 'region', geo: { lon: -79.7, lat: 9.1, radius: 2.2 } },
  { id: 'south-america', name: 'South America', type: 'continent', geo: { lon: -70, lat: 0, radius: 10 } },
  { id: 'caribbean-sea', name: 'Caribbean Sea', type: 'sea', geo: { lon: -75, lat: 15, radius: 6 } },
  { id: 'greater-antilles', name: 'Greater Antilles', type: 'region', geo: { lon: -75, lat: 20, radius: 5 } },
  { id: 'lesser-antilles', name: 'Lesser Antilles', type: 'region', geo: { lon: -62, lat: 14, radius: 3.5 } },
  { id: 'bahamas', name: 'Bahamas', type: 'region', geo: { lon: -76, lat: 24, radius: 3 } },
  { id: 'atlantic-ocean', name: 'Atlantic Ocean', type: 'ocean', geo: { lon: -50, lat: 30, radius: 12 } },
  { id: 'labrador-sea', name: 'Labrador Sea', type: 'sea', geo: { lon: -55, lat: 58, radius: 5 } },
  { id: 'greenland', name: 'Greenland', type: 'region', geo: { lon: -42, lat: 72, radius: 8 } },
]

export function getNorthAmericaRegionById(id: string): Region | undefined {
  return northAmericaRegions.find((r) => r.id === id)
}
