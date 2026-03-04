'use client';

import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default leaflet icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Lublin KMP coordinates
const LUBLIN_CENTER: [number, number] = [51.2465, 22.5684];

const POLICE_STATIONS = [
    { name: "KMP Lublin", lat: 51.2465, lng: 22.5684, color: "#1a237e" },
    { name: "I Komisariat Policji", lat: 51.2490, lng: 22.5610, color: "#e53935" },
    { name: "II Komisariat Policji", lat: 51.2330, lng: 22.5480, color: "#43a047" },
    { name: "III Komisariat Policji", lat: 51.2290, lng: 22.6050, color: "#fb8c00" },
    { name: "IV Komisariat Policji", lat: 51.2700, lng: 22.5510, color: "#8e24aa" },
    { name: "V Komisariat Policji", lat: 51.2640, lng: 22.5850, color: "#00acc1" },
];

export default function MapComponent() {
    return (
        <MapContainer
            center={LUBLIN_CENTER}
            zoom={12}
            style={{ height: "400px", width: "100%", borderRadius: "12px", zIndex: 0 }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {POLICE_STATIONS.map((station, idx) => (
                <Marker key={idx} position={[station.lat, station.lng]}>
                    <Popup>
                        <strong>{station.name}</strong><br />
                        Lublin
                    </Popup>
                </Marker>
            ))}

            {/* Przykładowe okręgi imitujące podział na rewiry / dzielnice (zamiast skomplikowanych poligonów geojson) */}
            {POLICE_STATIONS.map((station, idx) => (
                <Circle
                    key={`circle-${idx}`}
                    center={[station.lat, station.lng]}
                    pathOptions={{ color: station.color, fillColor: station.color, fillOpacity: 0.1 }}
                    radius={1500}
                />
            ))}
        </MapContainer>
    );
}

