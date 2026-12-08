import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import Dashboard from './pages/Dashboard'
import { ZonePage } from './pages/ZonePage'
import { LocationCheckPage, NearestZonePage } from './pages/LocationTools'
import { IntelligenceTable, PriorityVillagesPage, RelocationSitesPage } from './pages/DataPages'

export default function App(){return <AppShell><Routes><Route path="/dashboard" element={<Dashboard/>}/><Route path="/red-zones" element={<ZonePage kind="red"/>}/><Route path="/flood-zones" element={<ZonePage kind="flood"/>}/><Route path="/location-check" element={<LocationCheckPage/>}/><Route path="/priority-villages" element={<PriorityVillagesPage/>}/><Route path="/locations" element={<IntelligenceTable type="locations"/>}/><Route path="/relocation-sites" element={<RelocationSitesPage/>}/><Route path="/nearest-green-zone" element={<NearestZonePage kind="green"/>}/><Route path="/nearest-safe-zone" element={<NearestZonePage kind="safe"/>}/><Route path="*" element={<Navigate to="/dashboard" replace/>}/></Routes></AppShell>}
