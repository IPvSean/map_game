import { geoNaturalEarth1, geoPath } from 'd3-geo'

export const NORTH_AMERICA_VIEWBOX = { width: 800, height: 520 }

/** Framed like the worksheet: Pacific west → Atlantic east, Arctic north → N. South America. */
export const northAmericaProjection = geoNaturalEarth1()
  .translate([NORTH_AMERICA_VIEWBOX.width / 2, NORTH_AMERICA_VIEWBOX.height / 2])
  .scale(280)
  .center([-90, 40])

export const northAmericaGeoPathGenerator = geoPath(northAmericaProjection)

export function northAmericaGeoToSvg(lon: number, lat: number): [number, number] {
  return northAmericaProjection([lon, lat]) ?? [0, 0]
}

export function northAmericaGeoRadiusToSvg(
  lon: number,
  lat: number,
  radiusDeg: number,
): number {
  const [cx] = northAmericaGeoToSvg(lon, lat)
  const [ex] = northAmericaGeoToSvg(lon + radiusDeg, lat)
  return Math.abs(ex - cx)
}
