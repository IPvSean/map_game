import type { CountryPath } from '../buildCountryPaths'
import type { WaterPath } from '../buildWaterPaths'
import type { LandCircleZone, MapFeaturePath } from '../mapFeatures'
import type { Region } from '../regions'
import type { WaterCircleZone } from '../waterCircleZones'

export type LevelId =
  | 'world'
  | 'europe'
  | 'asia'
  | 'africa'
  | 'north-america'
  | 'south-america'

export interface MapLevelDefinition {
  id: LevelId
  title: string
  subtitle: string
  regions: Region[]
  getRegionById: (id: string) => Region | undefined
  getCountryPaths: () => CountryPath[]
  getWaterPaths: () => WaterPath[]
  getWaterCircleZones: () => WaterCircleZone[]
  getFeaturePaths?: () => MapFeaturePath[]
  getLandCircleZones?: () => LandCircleZone[]
  findRegionAtDrop: (
    svg: SVGSVGElement,
    svgX: number,
    svgY: number,
  ) => Region | undefined
  isWaterRegion: (regionId: string) => boolean
  isCountryInRegion: (countryName: string, regionId: string) => boolean
  viewBox: { width: number; height: number }
  geoToSvg: (lon: number, lat: number) => [number, number]
  geoRadiusToSvg: (lon: number, lat: number, radiusDeg: number) => number
  /** Northern water band for Arctic Ocean (Europe / Asia levels). */
  arcticBandMaxSvgY?: number
}
