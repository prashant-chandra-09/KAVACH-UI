
import type { GeoCollection, GeoFeature, ZoneLayer } from '../types/gis'

export function prettyKey(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, char => char.toUpperCase())
}

export function recordsFrom(
  data: GeoCollection | GeoFeature[] | GeoFeature | null | undefined
): Record<string, unknown>[] {
  const collection = collectionFrom(data)

  return collection.features.map(feature => ({
    ...(feature.properties ?? {}),
    geometry: feature.geometry,
  }))
}

export function prettyValue(value: unknown): string {
  if (value === null || value === undefined) return 'N/A'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (typeof value === 'number') return value.toLocaleString()
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

export function priorityColor(priority: unknown): string {
  const value = String(priority ?? '').toLowerCase()

  if (value.includes('high') || value.includes('critical') || value === '3') {
    return '#cf3c3c'
  }

  if (value.includes('medium') || value.includes('moderate') || value === '2') {
    return '#d69a25'
  }

  return '#25865a'
}

export function displayName(
  properties: Record<string, unknown>,
  category: ZoneLayer
): string {
  if (category === 'redZones') {
    const zone = Number(properties.zone_class)
    return zone === 2 ? 'RED ZONE' : zone === 1 ? 'YELLOW ZONE' : 'GREEN ZONE'
  }

  const name =
    properties.name ??
    properties.village_name ??
    properties.site_name ??
    properties.location_name

  return name ? String(name) : prettyKey(category)
}

export function collectionFrom(
  data: GeoCollection | GeoFeature[] | GeoFeature | null | undefined
): GeoCollection {
  if (!data) {
    return { type: 'FeatureCollection', features: [] }
  }

  if (Array.isArray(data)) {
    return { type: 'FeatureCollection', features: data }
  }

  if ('features' in data) {
    return data
  }

  return {
    type: 'FeatureCollection',
    features: [data]
  }
}
