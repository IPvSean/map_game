/** Country lists for North America level (world-atlas 110m names). */
export const NORTH_AMERICA_REGION_COUNTRIES: Record<string, string[]> = {
  canada: ['Canada'],
  'united-states': ['United States of America'],
  mexico: ['Mexico'],
  greenland: ['Greenland'],
  'central-america': [
    'Guatemala',
    'Belize',
    'Honduras',
    'El Salvador',
    'Nicaragua',
    'Costa Rica',
    'Panama',
  ],
  'south-america': [
    'Colombia',
    'Venezuela',
    'Guyana',
    'Suriname',
    'Ecuador',
    'Peru',
    'Brazil',
    'Bolivia',
    'Paraguay',
    'Chile',
    'Argentina',
    'Uruguay',
    'Falkland Is.',
  ],
  'greater-antilles': [
    'Cuba',
    'Jamaica',
    'Haiti',
    'Dominican Rep.',
    'Puerto Rico',
  ],
  'lesser-antilles': ['Trinidad and Tobago'],
  bahamas: ['Bahamas'],
}

export const NORTH_AMERICA_WATER_REGIONS = new Set([
  'pacific-ocean',
  'bering-sea',
  'arctic-ocean',
  'gulf-of-alaska',
  'hudson-bay',
  'great-lakes',
  'gulf-of-mexico',
  'caribbean-sea',
  'atlantic-ocean',
  'labrador-sea',
])

export const NORTH_AMERICA_FEATURE_REGIONS = new Set(['panama-canal'])

const countryToRegion = new Map<string, string>()
for (const [regionId, countries] of Object.entries(NORTH_AMERICA_REGION_COUNTRIES)) {
  for (const country of countries) {
    countryToRegion.set(country, regionId)
  }
}

export function getNorthAmericaRegionForCountry(
  countryName: string,
): string | undefined {
  return countryToRegion.get(countryName)
}

export function isNorthAmericaCountryInRegion(
  countryName: string,
  regionId: string,
): boolean {
  return countryToRegion.get(countryName) === regionId
}
