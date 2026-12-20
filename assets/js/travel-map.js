/* Interactive world map of visited places (Leaflet + MarkerCluster).
   Tiles: OpenStreetMap standard tiles (grayscaled with CSS to match the page). */
(function () {
  "use strict";

  var el = document.getElementById("travel-map");
  if (!el || typeof L === "undefined" || typeof L.markerClusterGroup !== "function") {
    return;
  }

  // Places I have visited. Gansu is represented by its capital, Lanzhou.
  var places = [
    { name: "Wuxi", lat: 31.4912, lng: 120.3119 },
    { name: "Yangzhou", lat: 32.3942, lng: 119.4129 },
    { name: "Nanjing", lat: 32.0603, lng: 118.7969 },
    { name: "Suzhou", lat: 31.2989, lng: 120.5853 },
    { name: "Taizhou", lat: 32.4558, lng: 119.9152 },
    { name: "Shanghai", lat: 31.2304, lng: 121.4737 },
    { name: "Beijing", lat: 39.9042, lng: 116.4074 },
    { name: "Gansu", lat: 36.0611, lng: 103.8343 },
    { name: "Qingdao", lat: 36.0671, lng: 120.3826 },
    { name: "Hangzhou", lat: 30.2741, lng: 120.1551 },
    { name: "Shenzhen", lat: 22.5431, lng: 114.0579 },
    { name: "Guangzhou", lat: 23.1291, lng: 113.2644 },
    { name: "Yantai", lat: 37.4638, lng: 121.4479 },
    { name: "Anji", lat: 30.6382, lng: 119.6802 },
    { name: "Xining", lat: 36.6171, lng: 101.7782 },
    { name: "Zhenjiang", lat: 32.1878, lng: 119.4258 },
    { name: "Changzhou", lat: 31.8107, lng: 119.974 },
    { name: "Sanya", lat: 18.2528, lng: 109.5119 },
    { name: "Wuzhishan", lat: 18.7751, lng: 109.5169 },
    { name: "Haikou", lat: 20.044, lng: 110.1999 },
    { name: "Hong Kong", lat: 22.3193, lng: 114.1694 },
    { name: "Taipei", lat: 25.033, lng: 121.5654 },
    { name: "San Francisco", lat: 37.7749, lng: -122.4194 },
    { name: "Berkeley", lat: 37.8715, lng: -122.273 },
    { name: "Chicago", lat: 41.8781, lng: -87.6298 },
    { name: "West Lafayette", lat: 40.4259, lng: -86.9081 },
    { name: "Las Vegas", lat: 36.1699, lng: -115.1398 },
    { name: "Los Angeles", lat: 34.0522, lng: -118.2437 },
    { name: "Arizona", lat: 34.3, lng: -111.7 }
  ];

  var FLAG_SVG =
    '<svg class="flag-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M6.5 22V2.5" fill="none" stroke="#b91c1c" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M7.5 3.2h12.6l-3.2 4.3 3.2 4.3H7.5z" fill="#d92b2b"/>' +
    "</svg>";

  var map = L.map(el, {
    center: [30, 0],
    zoom: 2,
    minZoom: 0,
    maxZoom: 15,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    scrollWheelZoom: false,
    worldCopyJump: true
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);

  var flagIcon = L.divIcon({
    className: "flag-marker",
    html: FLAG_SVG,
    iconSize: [24, 24],
    iconAnchor: [6.5, 22]
  });

  var markers = L.markerClusterGroup({
    maxClusterRadius: 55,
    disableClusteringAtZoom: 8,
    showCoverageOnHover: false,
    spiderfyOnMaxZoom: false,
    iconCreateFunction: function (cluster) {
      var svg =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M6.5 22V2.5" fill="none" stroke="#b91c1c" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M7.5 3.2h12.6l-3.2 4.3 3.2 4.3H7.5z" fill="#d92b2b"/>' +
        '<text x="13.8" y="9.8" text-anchor="middle" fill="#fff" font-size="6.2" font-weight="700" font-family="Inter, Arial, sans-serif">' +
        cluster.getChildCount() +
        "</text></svg>";
      return L.divIcon({
        className: "flag-cluster",
        html: svg,
        iconSize: [34, 34],
        iconAnchor: [9.2, 31.2]
      });
    }
  });

  var bounds = L.latLngBounds([]);
  places.forEach(function (place) {
    var marker = L.marker([place.lat, place.lng], {
      icon: flagIcon,
      title: place.name,
      alt: place.name
    });
    marker.bindTooltip(place.name, {
      direction: "right",
      offset: [12, -14],
      className: "flag-tooltip",
      opacity: 1
    });
    markers.addLayer(marker);
    bounds.extend([place.lat, place.lng]);
  });

  map.addLayer(markers);
  map.fitBounds(bounds, { padding: [18, 18] });
})();
