import { MapContainer, Marker, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { ChangeView } from "./ChangeView";

const customIcon = new L.Icon({
  iconUrl: "/images/icon-location.svg",
  iconSize: [40, 50],
  iconAnchor: [20, 50],
  popupAnchor: [0, -50],
});

type Props = {
  lat: number;
  lon: number;
};

export default function Map({ lat, lon }: Props) {
  const center: [number, number] = [lat, lon];
  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom={false}
      style={{ height: "620px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ChangeView center={center} />
      <Marker position={center} icon={customIcon}></Marker>
    </MapContainer>
  );
}
