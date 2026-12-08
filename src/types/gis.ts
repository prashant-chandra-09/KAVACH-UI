import type { Geometry } from 'geojson'

export type Coordinates = {
  lat: number
  lon: number
}

export type ZoneLayer =
  | 'redZones'
  | 'floodZones'
  | 'villages'
  | 'locations'
  | 'sites'
  | 'selected'
  | 'routes'

export type GeoFeature = {
  type: 'Feature'
  geometry: Geometry | null
  properties: Record<string, unknown> | null
  id?: string | number
}

export type GeoCollection = {
  type: 'FeatureCollection'
  features: GeoFeature[]
}
