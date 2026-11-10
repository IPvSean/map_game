import type { FeatureCollection } from 'geojson'
import { buildCountryPaths } from '../buildCountryPaths'
import { buildMarinePaths } from '../buildMarinePaths'
import type { WaterPath } from '../buildWaterPaths'
import { createMapHitTest } from '../createMapHitTest'
import type { LandCircleZone } from '../mapFeatures'
import {
  NORTH_AMERICA_FEATURE_REGIONS,
  NORTH_AMERICA_WATER_REGIONS,
  getNorthAmericaRegionForCountry,
  isNorthAmericaCountryInRegion,
} from '../northAmericaGeography'
import { NORTH_AMERICA_MARINE_NAME_TO_REGION } from '../northAmericaMarineNames'
import {
  NORTH_AMERICA_VIEWBOX,
  northAmericaGeoRadiusToSvg,
  northAmericaGeoToSvg,
  northAmericaProjection,
} from '../northAmericaProjection'
import {
  getNorthAmericaRegionById,
  northAmericaRegions,
} from '../northAmericaRegions'
import northAmericaMarineGeo from '../naturalEarth/ne_50m_north_america_marine_polys.json'
import type { WaterCircleZone } from '../waterCircleZones'
import {
  NORTH_AMERICA_FEATURE_HIT_PRIORITY,
  NORTH_AMERICA_OPEN_OCEAN_HIT_PRIORITY,
  NORTH_AMERICA_WATER_HIT_PRIORITY,
} from '../waterHitPriority'
import type { MapLevelDefinition } from './types'

const PANAMA_CANAL_ID = 'panama-canal'
const LESSER_ANTILLES_ID = 'lesser-antilles'

/** Open water in the northern strip (above ~70°N; land / named seas still win). */
const ARCTIC_BAND_MAX_SVG_Y = Math.max(
  ...[-160, -120, -80, -40].map((lon) => northAmericaGeoToSvg(lon, 70)[1]),
)

let cachedPaths: ReturnType<typeof buildCountryPaths> | null = null
let cachedWaterPaths: WaterPath[] | null = null

function getCountryPaths() {
  if (!cachedPaths) {
    cachedPaths = buildCountryPaths(
      northAmericaProjection,
      getNorthAmericaRegionForCountry,
    )
  }
  return cachedPaths
}

function getWaterPaths() {
  if (!cachedWaterPaths) {
    cachedWaterPaths = buildMarinePaths(
      northAmericaProjection,
      northAmericaMarineGeo as unknown as FeatureCollection,
      NORTH_AMERICA_MARINE_NAME_TO_REGION,
    )
  }
  return cachedWaterPaths
}

function getWaterCircleZones(): WaterCircleZone[] {
  return []
}

function circleForRegion(regionId: string): LandCircleZone | null {
  const region = getNorthAmericaRegionById(regionId)
  if (!region) return null
  const [cx, cy] = northAmericaGeoToSvg(region.geo.lon, region.geo.lat)
  const r = northAmericaGeoRadiusToSvg(
    region.geo.lon,
    region.geo.lat,
    region.geo.radius,
  )
  return { regionId, cx, cy, r }
}

function getLandCircleZones(): LandCircleZone[] {
  return [PANAMA_CANAL_ID, LESSER_ANTILLES_ID]
    .map(circleForRegion)
    .filter((z): z is LandCircleZone => z != null)
}

const hitTest = createMapHitTest({
  getRegionById: getNorthAmericaRegionById,
  waterHitPriority: NORTH_AMERICA_WATER_HIT_PRIORITY,
  openOceanHitPriority: NORTH_AMERICA_OPEN_OCEAN_HIT_PRIORITY,
  featureHitPriority: NORTH_AMERICA_FEATURE_HIT_PRIORITY,
  arcticBand: { regionId: 'arctic-ocean', maxSvgY: ARCTIC_BAND_MAX_SVG_Y },
})

export const northAmericaLevel: MapLevelDefinition = {
  id: 'north-america',
  title: 'North America',
  subtitle: 'Countries, seas & islands',
  regions: northAmericaRegions,
  getRegionById: getNorthAmericaRegionById,
  getCountryPaths,
  getWaterPaths,
  getWaterCircleZones,
  getLandCircleZones,
  findRegionAtDrop: hitTest.findRegionAtDrop,
  isWaterRegion: (id) => NORTH_AMERICA_WATER_REGIONS.has(id),
  isCountryInRegion: (countryName, regionId) => {
    if (NORTH_AMERICA_FEATURE_REGIONS.has(regionId)) return false
    return isNorthAmericaCountryInRegion(countryName, regionId)
  },
  viewBox: NORTH_AMERICA_VIEWBOX,
  geoToSvg: northAmericaGeoToSvg,
  geoRadiusToSvg: northAmericaGeoRadiusToSvg,
  arcticBandMaxSvgY: ARCTIC_BAND_MAX_SVG_Y,
}
