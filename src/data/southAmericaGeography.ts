/** Country lists for South America level (world-atlas 110m names). */
export const SOUTH_AMERICA_REGION_COUNTRIES: Record<string, string[]> = {
  'central-america': [
    'Guatemala',
    'Belize',
    'Honduras',
    'El Salvador',
    'Nicaragua',
    'Costa Rica',
    'Panama',
  ],
  'caribbean-south-america': ['Colombia', 'Venezuela'],
  'the-guianas': ['Guyana', 'Suriname'],
  'andean-south-america': ['Ecuador', 'Peru', 'Bolivia'],
  brazil: ['Brazil'],
  'southern-cone': ['Chile', 'Argentina', 'Uruguay', 'Paraguay'],
  'falkland-islands': ['Falkland Is.'],
}

export const SOUTH_AMERICA_WATER_REGIONS = new Set([
  'southern-ocean',
  'strait-of-magellan',
  'atlantic-ocean',
  'pacific-ocean',
  'lake-titicaca',
  'caribbean-sea',
])

export const SOUTH_AMERICA_FEATURE_REGIONS = new Set([
  'galapagos-islands',
  'tierra-del-fuego',
  'cape-horn',
  'andes-mountains',
  'atacama-desert',
  'amazon-river',
  'panama-canal',
])

const countryToRegion = new Map<string, string>()
for (const [regionId, countries] of Object.entries(SOUTH_AMERICA_REGION_COUNTRIES)) {
  for (const country of countries) {
    countryToRegion.set(country, regionId)
  }
}

export function getSouthAmericaRegionForCountry(
  countryName: string,
): string | undefined {
  return countryToRegion.get(countryName)
}

export function isSouthAmericaCountryInRegion(
  countryName: string,
  regionId: string,
): boolean {
  return countryToRegion.get(countryName) === regionId
}
