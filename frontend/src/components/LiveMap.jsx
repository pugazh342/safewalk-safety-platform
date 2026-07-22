import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { socket, joinActiveRequest, triggerEmergencySOS } from '../services/socket';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// --- NEW: Helper component to auto-zoom the map to fit both markers ---
const AutoZoom = ({ userLoc, volLoc }) => {
  const map = useMap();
  useEffect(() => {
    if (userLoc && volLoc) {
      const bounds = L.latLngBounds(
        [userLoc.lat, userLoc.lng],
        [volLoc.lat, volLoc.lng]
      );
      // Fits both markers on screen with a 50px visual padding
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, userLoc, volLoc]);
  return null;
};
// ----------------------------------------------------------------------

const LiveMap = ({ requestId = "TEST_REQUEST_123" }) => {
  const [userLocation, setUserLocation] = useState({ lat: 12.2285, lng: 79.0664 });
  const [volunteerLocation, setVolunteerLocation] = useState(null);

  useEffect(() => {
    joinActiveRequest(requestId);

    socket.on('location_update', (data) => {
      setVolunteerLocation({ lat: data.lat, lng: data.lng });
    });

    return () => {
      socket.off('location_update');
    };
  }, [requestId]);

  const handleSOS = () => {
    triggerEmergencySOS({
      requestId,
      userId: "USER_123",
      lat: userLocation.lat,
      lng: userLocation.lng
    });
    alert("🚨 SOS TRIGGERED! Admin and Emergency Contacts Notified.");
  };

  return (
    <div className="relative w-full h-[500px] rounded-lg overflow-hidden border-2 border-gray-200 shadow-lg">
      <MapContainer 
        center={[userLocation.lat, userLocation.lng]} 
        zoom={14} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        <Marker position={[userLocation.lat, userLocation.lng]}>
          <Popup>You are here</Popup>
        </Marker>

        {volunteerLocation && (
          <>
            <Marker position={[volunteerLocation.lat, volunteerLocation.lng]}>
              <Popup>Volunteer is arriving...</Popup>
            </Marker>
            {/* Triggers the auto-zoom logic when volunteer location exists */}
            <AutoZoom userLoc={userLocation} volLoc={volunteerLocation} />
          </>
        )}
      </MapContainer>

      <button 
        onClick={handleSOS}
        className="absolute bottom-6 right-6 z-[1000] bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-full shadow-2xl flex items-center gap-2 transition-transform transform hover:scale-105"
      >
        🚨 SOS
      </button>
    </div>
  );
};

export default LiveMap;