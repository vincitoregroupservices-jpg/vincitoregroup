"use client";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const ProjectsMap = ({ projects }) => (
  <MapContainer
    className="z-1"
    center={[23.0, 72.67712469815]}
    zoom={10}
    style={{ width: "100%", height: "600px" }}
    dragging={!L.Browser.mobile} // allow dragging only on non-touch devices
    tap={false}
    gestureHandling={true}
  >
    <TileLayer
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    />
    {projects.map((site) => (
      <Marker
        key={site.name}
        position={[site.coordinates.lat, site.coordinates.lng]}
        icon={redIcon}
      >
        <Popup className="bg-gold-lighter">
          <h3 className="font-semibold">{site.name}</h3>
          <Link href={site.locationLink} target="_blank">
            <button className="mt-2 px-2 py-1 bg-gold-dark text-white rounded">
              Get Location
            </button>
          </Link>
        </Popup>
      </Marker>
    ))}
  </MapContainer>
);

export default ProjectsMap;
