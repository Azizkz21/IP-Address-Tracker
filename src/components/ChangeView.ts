import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";

export function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  const prevCenter = useRef(center);

  useEffect(() => {
    const [prevLat, prevLon] = prevCenter.current;
    const [newLat, newLon] = center;

    if (prevLat !== newLat || prevLon !== newLon) {
      map.flyTo(center, 13, { duration: 1.5 });
      prevCenter.current = center;
    }
  }, [center, map]);

  return null;
}
