import axios from 'axios'
import { useMutation, useQuery } from '@tanstack/react-query'

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

const api = axios.create({
  baseURL: API,
  timeout: 30000,
})

type Coordinates = {
  lat: number
  lon: number
}

export function useRedZones() {
  return useQuery({
    queryKey: ['redZones'],
    queryFn: async () => {
      const { data } = await api.get('/api/zone/redzones')
      return data
    },
  })
}

export function useFloodZones() {
  return useQuery({
    queryKey: ['floodZones'],
    queryFn: async () => {
      const { data } = await api.get('/api/zone/flood-zones')
      return data
    },
  })
}

export function usePriorityVillages(tier?: string) {
  return useQuery({
    queryKey: ['priorityVillages', tier],
    queryFn: async () => {
      const { data } = await api.get('/api/zone/priority-villages', {
        params: tier ? { tier } : {},
      })
      return data
    },
  })
}

export function useLocations() {
  return useQuery({
    queryKey: ['locations'],
    queryFn: async () => {
      const { data } = await api.get('/api/zone/locations')
      return data
    },
  })
}

export function useRelocationSites() {
  return useQuery({
    queryKey: ['relocationSites'],
    queryFn: async () => {
      const { data } = await api.get('/api/zone/relocation-sites')
      return data
    },
  })
}

export function useCheckLocation() {
  return useMutation({
    mutationFn: async (point: Coordinates) => {
      const { data } = await api.get('/api/zone/check-location', {
        params: point,
      })
      return data
    },
  })
}

export function useNearestGreenZone() {
  return useMutation({
    mutationFn: async (point: Coordinates) => {
      const { data } = await api.get('/api/zone/nearest-green-zone', {
        params: point,
      })
      return data
    },
  })
}

export function useNearestSafeZone() {
  return useMutation({
    mutationFn: async (point: Coordinates) => {
      const { data } = await api.get('/api/zone/nearest-safe-zone', {
        params: point,
      })
      return data
    },
  })
}
