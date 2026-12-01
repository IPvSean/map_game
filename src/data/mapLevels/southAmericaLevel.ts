import type { FeatureCollection } from 'geojson'
import { buildCountryPaths } from '../buildCountryPaths'
import { buildMarinePaths } from '../buildMarinePaths'
import type { WaterPath } from '../buildWaterPaths'
import { createMapHitTest } from '../createMapHitTest'
import type { LandCircleZone } from '../mapFeatures'
import { getSouthAmericaFeaturePaths } from '../southAmericaFeatures'
import {
  SOUTH_AMERICA_FEATURE_REGIONS,
  SOUTH_AMERICA_WATER_REGIONS,
  getSouthAmericaRegionForCountry,
  isSouthAmericaCountryInRegion,
} from '../southAmericaGeography'
import { SOUTH_AMERICA_MARINE_NAME_TO_REGION } from '../southAmericaMarineNames'
import {
  SOUTH_AMERICA_VIEWBOX,
  southAmericaGeoRadiusToSvg,
  southAmericaGeoToSvg,
  southAmericaProjection,
} from '../southAmericaProjection'
import {
  getSouthAmericaRegionById,
  southAmericaRegions,
} from '../southAmericaRegions'
import southAmericaMarineGeo from '../naturalEarth/ne_50m_south_america_marine_polys.json'
import type { WaterCircleZone } from '../waterCircleZones'
import {
  SOUTH_AMERICA_FEATURE_HIT_PRIORITY,
  SOUTH_AMERICA_OPEN_OCEAN_HIT_PRIORITY,
  SOUTH_AMERICA_WATER_HIT_PRIORITY,
} from '../waterHitPriority'
import type { MapLevelDefinition } from './types'

const STRAIT_OF_MAGELLAN_ID = 'strait-of-magellan'
const LAND_CIRCLE_IDS = [
  'panama-canal',
  'cape-horn',
  'galapagos-islands',
  'the-guianas',
] as const

let cachedPaths: ReturnType<typeof buildCountryPaths> | null = null
let cachedWaterPaths: WaterPath[] | null = null

function getCountryPaths() {
  if (!cachedPaths) {
    cachedPaths = buildCountryPaths(
      southAmericaProjection,
      getSouthAmericaRegionForCountry,
    )
  }
  return cachedPaths
}

function getWaterPaths() {
  if (!cachedWaterPaths) {
    cachedWaterPaths = buildMarinePaths(
      southAmericaProjection,
      southAmericaMarineGeo as unknown as FeatureCollection,
      SOUTH_AMERICA_MARINE_NAME_TO_REGION,
    )
  }
  return cachedWaterPaths
}

function circleForRegion(regionId: string): LandCircleZone | WaterCircleZone | null {
  const region = getSouthAmericaRegionById(regionId)
  if (!region) return null
  const [cx, cy] = southAmericaGeoToSvg(region.geo.lon, region.geo.lat)
  const r = southAmericaGeoRadiusToSvg(
    region.geo.lon,
    region.geo.lat,
    region.geo.radius,
  )
  return { regionId, cx, cy, r }
}

function getWaterCircleZones(): WaterCircleZone[] {
  const zone = circleForRegion(STRAIT_OF_MAGELLAN_ID)
  return zone ? [zone] : []
}

function getLandCircleZones(): LandCircleZone[] {
  return LAND_CIRCLE_IDS.map(circleForRegion).filter(
    (z): z is LandCircleZone => z != null,
  )
}

const hitTest = createMapHitTest({
  getRegionById: getSouthAmericaRegionById,
  waterHitPriority: SOUTH_AMERICA_WATER_HIT_PRIORITY,
  openOceanHitPriority: SOUTH_AMERICA_OPEN_OCEAN_HIT_PRIORITY,
  featureHitPriority: SOUTH_AMERICA_FEATURE_HIT_PRIORITY,
})

export const southAmericaLevel: MapLevelDefinition = {
  id: 'south-america',
  title: 'South America',
  subtitle: 'Regions, landmarks & seas',
  regions: southAmericaRegions,
  getRegionById: getSouthAmericaRegionById,
  getCountryPaths,
  getWaterPaths,
  getWaterCircleZones,
  getFeaturePaths: getSouthAmericaFeaturePaths,
  getLandCircleZones,
  findRegionAtDrop: hitTest.findRegionAtDrop,
  isWaterRegion: (id) => SOUTH_AMERICA_WATER_REGIONS.has(id),
  isCountryInRegion: (countryName, regionId) => {
    if (SOUTH_AMERICA_FEATURE_REGIONS.has(regionId)) return false
    return isSouthAmericaCountryInRegion(countryName, regionId)
  },
  viewBox: SOUTH_AMERICA_VIEWBOX,
  geoToSvg: southAmericaGeoToSvg,
  geoRadiusToSvg: southAmericaGeoRadiusToSvg,
}
