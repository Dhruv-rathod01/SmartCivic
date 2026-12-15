
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup
} from "react-leaflet";
import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import { renderToStaticMarkup } from "react-dom/server";
import "leaflet.markercluster";

import { useState } from "react";
import {
    LeafletContext,
    useLeafletContext
} from "@react-leaflet/core";
import {
    FaTrash,
    FaTint,
    FaRoad,
    FaLightbulb,
    FaTree,
    FaBolt,
    FaDog,
    FaWater,
    FaBuilding,
    FaToilet,
    FaVolumeUp,
    FaExclamationTriangle,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaBug
} from "react-icons/fa";

import "leaflet/dist/leaflet.css";
import "./CivicMap.css";

// Category based marker icons and colors
const markerStyles = {
    "Garbage": {
        icon: FaTrash,
        color: "#dc2626"
    },
    "Water Supply & Quality": {
        icon: FaTint,
        color: "#2563eb"
    },
    "Roads & Footpaths": {
        icon: FaRoad,
        color: "#ea580c"
    },
    "Streetlights": {
        icon: FaLightbulb,
        color: "#ca8a04"
    },
    "Parks & Trees": {
        icon: FaTree,
        color: "#16a34a"
    },
    "Electricity Issues": {
        icon: FaBolt,
        color: "#9333ea"
    },
    "Stray Animals": {
        icon: FaDog,
        color: "#a16207"
    },
    "Drainage Issues": {
        icon: FaWater,
        color: "#0891b2"
    },
    "Illegal Constructions": {
        icon: FaBuilding,
        color: "#64748b"
    },
    "Sanitation": {
        icon: FaToilet,
        color: "#0d9488"
    },
    "Noise Pollution": {
        icon: FaVolumeUp,
        color: "#db2777"
    },
    "Mosquito Control": {
        icon: FaBug,
        color: "#65a30d"
    },
    "Emergency Report": {
        icon: FaExclamationTriangle,
        color: "#dc2626"
    }
};

// Create custom Leaflet marker
const createMarkerIcon = (category) => {
    const style = Object.hasOwn(markerStyles, category)
        ? markerStyles[category]
        : {
            icon: FaMapMarkerAlt,
            color: "#64748b"
        };

    const Icon = style.icon;

    return L.divIcon({
        className: "custom-civic-marker",

        html: renderToStaticMarkup(
            <div
                className="civic-icon-circle"
                style={{ backgroundColor: style.color }}
            >
                <Icon />
            </div>
        ),

        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -20]
    });
};
const AutoCenterMap = ({ reports }) => {
    const map = useMap();

    const positions = reports
        .filter((item) => {
            const coords = item.coordinates?.coordinates;

            return Array.isArray(coords) &&
                coords.length === 2 &&
                coords.every(Number.isFinite);
        })
        .map((item) => [
            item.coordinates.coordinates[1],
            item.coordinates.coordinates[0]
        ]);

    const positionKey = JSON.stringify(positions);

    useEffect(() => {
        const points = JSON.parse(positionKey);

        if (points.length === 1) {
            map.setView(points[0], 15);
        } else if (points.length > 1) {
            map.fitBounds(points, {
                padding: [50, 50],
                maxZoom: 15
            });
        }
    }, [map, positionKey]);

    return null;
};
const ClusterGroup = ({ children }) => {
    const map = useMap();
    const [clusterGroup] = useState(() =>
        L.markerClusterGroup({
            maxClusterRadius: 45,
            spiderfyOnMaxZoom: true,
            showCoverageOnHover: false,
            zoomToBoundsOnClick: true,

            iconCreateFunction: (cluster) => {
                return L.divIcon({
                    html: `<div class="civic-cluster">
                        ${cluster.getChildCount()}
                    </div>`,
                    className: "custom-civic-cluster",
                    iconSize: [42, 42]
                });
            }
        })
    );

    useEffect(() => {
        map.addLayer(clusterGroup);

        return () => {
            map.removeLayer(clusterGroup);
        };
    }, [map, clusterGroup]);

    const context = useLeafletContext();

    return (
        <LeafletContext.Provider
            value={{
                ...context,
                layerContainer: clusterGroup
            }}
        >
            {children}
        </LeafletContext.Provider>
    );
};
const CivicMap = ({ reports = [] }) => {
    return (
        <div className="mt-6 overflow-hidden rounded-xl border border-zinc-800">

            <MapContainer
                center={[28.4744, 77.5040]}
                zoom={12}
                scrollWheelZoom={true}
                className="z-0 h-[450px] w-full md:h-[600px]"
            >

                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <ClusterGroup>

                {reports.map((item) => {
                    const coords = item.coordinates?.coordinates;

                    if (
                        !Array.isArray(coords) ||
                        coords.length !== 2 ||
                        !coords.every(Number.isFinite)
                    ) {
                        return null;
                    }
                    
                    const [longitude, latitude] = coords;

                    return (
                        <Marker
                            key={item._id}
                            position={[latitude, longitude]}
                            icon={createMarkerIcon(item.category)}
                            title={item.category || "Civic Issue"}
                        >

                            <Popup
                                className="civic-popup"
                                maxWidth={280}
                                minWidth={200}
                            >

                                <div className="w-[220px] sm:w-[260px]">

                                    {/* Complaint Image */}
                                    {item.photo && (
                                        <img
                                            src={item.photo}
                                            alt="Reported issue"
                                            className="h-36 w-full rounded-lg object-cover"
                                        />
                                    )}

                                    {/* Category and Status */}
                                    <div className="mt-3 flex items-start justify-between gap-2">

                                        <h3 className="text-sm font-bold text-white">
                                            {item.category}
                                        </h3>

                                        <span
                                            className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-medium ${
                                                item.status === "Resolved"
                                                    ? "bg-green-500/10 text-green-400"
                                                    : item.status === "In Progress"
                                                    ? "bg-blue-500/10 text-blue-400"
                                                    : "bg-amber-400/10 text-amber-400"
                                            }`}
                                        >
                                            {item.status || "Pending"}
                                        </span>

                                    </div>

                                    {/* Description */}
                                    <p className="line-clamp-3 text-xs leading-relaxed text-zinc-400">
                                        {item.description}
                                    </p>

                                    {/* Location and Date */}
                                    <div className="space-y-2 border-t border-zinc-800 pt-3">

                                        <div className="flex items-start gap-2 text-xs text-zinc-400">

                                            <FaMapMarkerAlt className="mt-0.5 shrink-0 text-amber-400" />

                                            <span>
                                                {item.location}
                                            </span>

                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-zinc-500">

                                            <FaCalendarAlt className="shrink-0 text-amber-400" />

                                            {item.date
                                                ? new Date(item.date).toLocaleDateString("en-IN")
                                                : "Recent"}

                                        </div>

                                        <div className="text-[10px] text-zinc-500">
                                            Approximate location
                                        </div>

                                    </div>

                                </div>

                            </Popup>

                        </Marker>
                       

                    );
                })}
                 </ClusterGroup>

            </MapContainer>

        </div>
    );
};

export default CivicMap;
