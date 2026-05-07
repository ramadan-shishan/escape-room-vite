import { useEffect, useRef } from 'react';
import L, { type LayerGroup, type Map as LeafletMap } from 'leaflet';
import './map.css';

type Coordinates = [number, number];

type MapPoint = {
  id: string;
  coords: Coordinates;
};

type MapProps = {
  center: Coordinates;
  points: MapPoint[];
  zoom: number;
  activePointId?: string;
  onMarkerClick?: (pointId: string) => void;
};

const createMarkerIcon = (isActive: boolean): L.DivIcon =>
  L.divIcon({
    className: 'map__marker-wrapper',
    html: `<span class="map__marker${isActive ? ' map__marker--active' : ''}"></span>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

const Map = ({
  center,
  points,
  zoom,
  activePointId,
  onMarkerClick,
}: MapProps): React.ReactElement => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<LeafletMap | null>(null);
  const markersLayerRef = useRef<LayerGroup | null>(null);

  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) {
      return;
    }

    const map = L.map(mapRef.current).setView(center, zoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    leafletMapRef.current = map;
    markersLayerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      leafletMapRef.current = null;
      markersLayerRef.current = null;
    };
  }, [center, zoom]);

  useEffect(() => {
    if (!leafletMapRef.current || !markersLayerRef.current) {
      return;
    }

    leafletMapRef.current.setView(center, zoom);
    markersLayerRef.current.clearLayers();

    points.forEach((point) => {
      const marker = L.marker(point.coords, {
        icon: createMarkerIcon(point.id === activePointId),
      });

      if (onMarkerClick) {
        marker.on('click', () => onMarkerClick(point.id));
      }

      marker.addTo(markersLayerRef.current as LayerGroup);
    });
  }, [activePointId, center, onMarkerClick, points, zoom]);

  return <div className="map__container" ref={mapRef}></div>;
};

export default Map;
export { type MapPoint };
