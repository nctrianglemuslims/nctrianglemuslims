import React from 'react'
import { MapContainer, TileLayer, Marker, ZoomControl } from 'react-leaflet'
import type { LatLngExpression } from 'leaflet'
import './leaflet-icon-fix'
import 'leaflet/dist/leaflet.css'

export interface MapProps<T> {
  /** Array of items to plot as markers */
  data: T[]
  /** Extract coordinates [lat, lng] from each item */
  getCoordinates: (item: T) => [number, number]
  /** Called when a marker is clicked */
  onMarkerClick?: (item: T) => void
  /** Initial map center; defaults to first item's coordinates */
  center?: [number, number]
  /** Initial zoom level; default is 13 */
  zoom?: number
  /** Map container style (width/height), defaults to full size */
  style?: React.CSSProperties
}

export function Map<T extends object>({
  data,
  getCoordinates,
  onMarkerClick,
  center,
  zoom = 13,
  style = { width: '100%', height: '400px' },
}: MapProps<T>) {
  // Determine center: prop or first data point
  const defaultCenter: LatLngExpression = center
    ? [center[0], center[1]]
    : data.length > 0
      ? getCoordinates(data[0])
      : [0, 0]

  return (
    <MapContainer
      center={defaultCenter}
      zoom={zoom}
      style={style}
      zoomControl={false}
      className="z-0"
    >
      <ZoomControl position="topright" />
      <TileLayer
        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {data.map((item, idx) => {
        const [lat, lng] = getCoordinates(item)
        return (
          <Marker
            key={idx}
            position={[lat, lng] as LatLngExpression}
            eventHandlers={{
              click: () => onMarkerClick && onMarkerClick(item),
            }}
          />
        )
      })}
    </MapContainer>
  )
}

export default Map
