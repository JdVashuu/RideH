import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Icon } from "leaflet";
import driverIcon from "../assets/car.svg";

function MapLogic() {
    const map = useMap();
    const [is_zoomed, setZoomed] = useState(false);

    useEffect(() => {
        const initLatLng = map.getCenter();
        const currentMarker = L.marker(initLatLng).addTo(map);
        const currentCircle = L.circle(initLatLng, { radius: 1 }).addTo(map);

        const positionHandler = (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            const accuracy = pos.coords.accuracy;
            const newLatLng = [lat, lng];

            currentMarker.setLatLng(newLatLng);
            currentCircle.setLatLng(newLatLng).setRadius(accuracy);

            map.setView(newLatLng);

            if (!is_zoomed) {
                map.fitBounds(currentCircle.getBounds());
                setZoomed = true;
            }
        };

        const errorHandler = (err) => {
            if (err.code === 1) {
                alert("Please allow access to location");
            } else {
                alert("Location couldnt be found");
            }
        };

        const watchId = navigator.geolocation.watchPosition(positionHandler, errorHandler);

        return () => {
            navigator.geolocation.clearWatch(watchId);
            currentMarker.removeFrom(map);
            currentCircle.removeFrom(map);
        };
    }, [map, is_zoomed]);

    return null;
}

export default function MapView() {
    let [markers, setMarkers] = useState([]);

    useEffect(() => {
        fetch("http://127.0.0.1:5000/api/getpeople/10")
            .then((res) => res.json())
            .then((data) => setMarkers(data));
    }, []);

    const customIcon = new Icon({
        iconUrl: driverIcon,
        iconSize: [30, 30],
    });
    return (
        <MapContainer
            center={[12.9629, 77.5775]}
            zoom={13}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%" }}
        >
            <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {markers.map((markers) => (
                <Marker position={markers.coord} icon={customIcon} />
            ))}
        </MapContainer>
    );
}
