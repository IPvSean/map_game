import { geoNaturalEarth1, geoPath } from 'd3-geo'

export const SOUTH_AMERICA_VIEWBOX = { width: 800, height: 520 }

/** Framed like the worksheet: Pacific west → Atlantic east, Panama north → Cape Horn south. */
export const southAmericaProjection = geoNaturalEarth1()
  .translate([SOUTH_AMERICA_VIEWBOX.width / 2, SOUTH_AMERICA_VIEWBOX.height / 2])
  .scale(360)
  .center([-60, -20])

export const southAmericaGeoPathGenerator = geoPath(southAmericaProjection)

export function southAmericaGeoToSvg(lon: number, lat: number): [number, number] {
  return southAmericaProjection([lon, lat]) ?? [0, 0]
}

export function southAmericaGeoRadiusToSvg(
  lon: number,
  lat: number,
  radiusDeg: number,
): number {
  const [cx] = southAmericaGeoToSvg(lon, lat)
  const [ex] = southAmericaGeoToSvg(lon + radiusDeg, lat)
  return Math.abs(ex - cx)
}
