export type Coordinates = {
  lat: number
  lon: number
}

export function coordinateFrom(value: unknown): Coordinates | undefined {
  if (!value || typeof value !== 'object') return undefined

  const point = value as Record<string, unknown>

  if (Array.isArray(point.coordinates) && point.coordinates.length >= 2) {
    const lon = Number(point.coordinates[0])
    const lat = Number(point.coordinates[1])

    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      return { lat, lon }
    }
  }

  const lat = Number(point.lat ?? point.latitude)
  const lon = Number(point.lon ?? point.lng ?? point.longitude)

  if (Number.isFinite(lat) && Number.isFinite(lon)) {
    return { lat, lon }
  }

  return undefined
}
