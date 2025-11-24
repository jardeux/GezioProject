import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./Map.module.css";
import { useCities } from "../contexts/CitiesContext";
import { useGeolocation } from "../hooks/useGeoLocation";
import Button from "./Button";

export default function Map() {
  const navigate = useNavigate();
  const { cities, currentCity } = useCities();
  const [mapPosition, setMapPosition] = useState([40, 0]);
  const [searchParams] = useSearchParams();
  const lat = searchParams.get("lat") || currentCity?.position?.lat || 40;
  const lng = searchParams.get("lng") || currentCity?.position?.lng || -8;
  const {
    isLoading: isLoadingPosition,
    position: geoLocationPosition,
    getPosition,
  } = useGeolocation();
  const mapRef = useRef(null);
  const buttonWrapperRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (lat && lng) setMapPosition([lat, lng]);
  }, [lat, lng]);

  // Harita sadece ilk defa oluşturulsun
  useEffect(() => {
    if (!mapRef.current) return;
    if (mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView(
      [mapPosition[0], mapPosition[1]],
      4
    );
    mapInstanceRef.current = map;

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    map.on("click", (e) => {
      const { lat, lng } = e.latlng;
      navigate(`form?lat=${lat}&lng=${lng}`);
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Şehir markerlarını güncelle
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Eski marker'ları temizle
    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) mapInstanceRef.current.removeLayer(layer);
    });

    // Yeni marker'ları ekle
    cities.forEach((city) => {
      L.marker([city.position.lat, city.position.lng])
        .addTo(mapInstanceRef.current)
        .bindPopup(`${city.emoji} ${city.cityName}`);
    });
  }, [cities]);

  // Konum değişince (örneğin şehir seçilince) yakınlaştır
  useEffect(() => {
    if (mapInstanceRef.current && lat && lng) {
      mapInstanceRef.current.flyTo([lat, lng], 12, { duration: 1.5 });
    }
  }, [lat, lng]);

  useEffect(() => {
    if (geoLocationPosition) {
      setMapPosition([geoLocationPosition.lat, geoLocationPosition.lng]);
    }
  }, [geoLocationPosition]);

  useEffect(() => {
    if (buttonWrapperRef.current) {
      L.DomEvent.disableClickPropagation(buttonWrapperRef.current);
    }
  }, []);

  return (
    <div ref={mapRef} className={styles.mapContainer}>
      <div ref={buttonWrapperRef}>
        {!geoLocationPosition && (
          <Button type="position" onClick={getPosition}>
            {isLoadingPosition ? "Locating..." : "Use My Location"}
          </Button>
        )}
      </div>
    </div>
  );
}
