import { useEffect, useState } from "react";
import type { Position } from "../types/type";

export function useIpMap(endpoint: string) {
  const [position, setPosition] = useState<Position>({
    lat: 51.50853,
    lon: -0.12574,
    query: endpoint,
    city: "London",
    timezone: "Europe/London",
    isp: "Datacamp Limited",
  });

  const [lastEndpoint, setLastEndpoint] = useState(endpoint);

  useEffect(() => {
    if (!endpoint) return;

    fetch(`http://ip-api.com/json/${endpoint}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (data.status !== "success") {
          throw new Error(data.message || "Invalid IP/domain");
        }

        setPosition({
          lat: data.lat,
          lon: data.lon,
          query: data.query,
          city: data.city,
          timezone: data.timezone,
          isp: data.isp,
        });

        setLastEndpoint(endpoint);
      })
      .catch(console.error);
  }, [endpoint]);

  const loading = endpoint !== lastEndpoint;

  return { position, loading };
}
