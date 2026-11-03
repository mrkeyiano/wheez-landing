import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const LAGOS = [6.4541, 3.4247];

const pinIcon = L.divIcon({
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  html:
    '<svg width="40" height="40" viewBox="0 0 24 24" fill="#FF0000" stroke="#111" stroke-width="1.4">' +
    '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"></path><circle cx="12" cy="10" r="2.6" fill="#fff"></circle></svg>',
});

// OpenStreetMap map where the vendor taps to drop a pin at the store entrance.
// `center` ({ lat, lng }) is the picked address, `pin` the dropped pin, if any.
export function MapPicker({ center, pin, onPin, borderColor }) {
  const el = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const onPinRef = useRef(onPin);
  onPinRef.current = onPin;

  useEffect(() => {
    const m = L.map(el.current, { center: LAGOS, zoom: 12, scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m);
    m.on('click', (e) => onPinRef.current(e.latlng.lat, e.latlng.lng));
    map.current = m;
    return () => {
      m.remove();
      map.current = null;
      marker.current = null;
    };
  }, []);

  useEffect(() => {
    if (center?.lat != null && center?.lng != null) map.current?.setView([center.lat, center.lng], 17);
  }, [center?.lat, center?.lng]);

  useEffect(() => {
    if (!map.current) return;
    if (!pin) {
      marker.current?.remove();
      marker.current = null;
    } else if (marker.current) {
      marker.current.setLatLng([pin.lat, pin.lng]);
    } else {
      marker.current = L.marker([pin.lat, pin.lng], { icon: pinIcon, interactive: false }).addTo(map.current);
    }
  }, [pin?.lat, pin?.lng]);

  return (
    <div
      ref={el}
      style={{ height: '260px', borderRadius: '18px', border: `2px solid ${borderColor ?? ''}`, overflow: 'hidden', cursor: 'crosshair' }}
    />
  );
}
