let map;

function initMap() {
map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: -35.15876859420145, lng: -69.9395043601627 },
    zoom: 15,
    styles: [
        {
        elementType: "geometry",
        stylers: [{ color: "#f5f5f5" }],
        },
        {
        elementType: "labels.icon",
        stylers: [{ visibility: "on" }],
        },
        {
        elementType: "labels.text.fill",
        stylers: [{ color: "#616161" }],
        },
        {
        elementType: "labels.text.stroke",
        stylers: [{ color: "#f5f5f5" }],
        },
        {
        featureType: "administrative.land_parcel",
        elementType: "labels.text.fill",
        stylers: [{ color: "#bdbdbd" }],
        },
        {
        featureType: "poi",
        elementType: "geometry",
        stylers: [{ color: "#eeeeee" }],
        },
        {
        featureType: "poi",
        elementType: "labels.text.fill",
        stylers: [{ color: "#757575" }],
        },
        {
        featureType: "poi.park",
        elementType: "geometry",
        stylers: [{ color: "#e5e5e5" }],
        },
        {
        featureType: "poi.park",
        elementType: "labels.text.fill",
        stylers: [{ color: "#9e9e9e" }],
        },
        {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#ffffff" }],
        },
        {
        featureType: "road.arterial",
        elementType: "labels.text.fill",
        stylers: [{ color: "#757575" }],
        },
        {
        featureType: "road.highway",
        elementType: "geometry",
        stylers: [{ color: "#dadada" }],
        },
        {
        featureType: "road.highway",
        elementType: "labels.text.fill",
        stylers: [{ color: "#616161" }],
        },
        {
        featureType: "road.local",
        elementType: "labels.text.fill",
        stylers: [{ color: "#9e9e9e" }],
        },
        {
        featureType: "transit.line",
        elementType: "geometry",
        stylers: [{ color: "#e5e5e5" }],
        },
        {
        featureType: "transit.station",
        elementType: "geometry",
        stylers: [{ color: "#eeeeee" }],
        },
        {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#c9c9c9" }],
        },
        {
        featureType: "water",
        elementType: "labels.text.fill",
        stylers: [{ color: "#9e9e9e" }],
        },
    ],
});
const image =
    "/assets/img/location-marker.png";
const beachMarker = new google.maps.Marker({
    position: { lat: -35.15876859420145, lng: -69.9395043601627 },
    map,
    labelOrigin: {x: 0, y: -100},
    icon: image,
});
}