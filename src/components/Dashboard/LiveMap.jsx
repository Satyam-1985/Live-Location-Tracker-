import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./map.css"; // 🔥 important

// 🎯 AUTO FOCUS
const FlyToTeam = ({ selectedTeam }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedTeam) {
      map.flyTo(selectedTeam.position, 17, { duration: 1.5 });
    }
  }, [selectedTeam, map]);

  return null;
};

// 🔥 GLOW ICON
const createGlowIcon = (status) => {
  let color = "green";

  if (status === "Moving") color = "yellow";
  if (status === "Alert") color = "red";

  return L.divIcon({
    className: "",
    html: `
      <div class="marker-container">
        <div class="pulse ${color}"></div>
        <div class="dot ${color}"></div>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
};

const LiveMap = ({ soldiers = [], selectedTeam }) => {
  return (
    <MapContainer
      center={[23.0225, 72.5714]}
      zoom={15}
      className="h-full w-full z-0"
    >
      {/* 🌍 DARK THEME MAP */}
      <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

      <FlyToTeam selectedTeam={selectedTeam} />

      {soldiers.map((s) => (
        <Marker
          key={s.id}
          position={s.position}
          icon={createGlowIcon(s.status)}
        >
          <Tooltip direction="top" offset={[0, -10]}>
            <div className="text-xs">
              <strong>{s.name}</strong> <br />
              {s.status} • {s.floor}
            </div>
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default LiveMap;