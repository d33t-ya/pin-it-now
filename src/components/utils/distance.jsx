// Zipcode to lat/lon approximation (simplified)
// In production, use a proper geocoding API
const zipcodeCoords = {
  "98011": { lat: 47.7523, lon: -122.2054 }, // Bothell
  "98012": { lat: 47.8603, lon: -122.2043 }, // Mill Creek
  "98290": { lat: 47.9129, lon: -122.0982 }, // Snohomish
  "98021": { lat: 47.8765, lon: -122.2087 }, // Bothell
  "98036": { lat: 47.8206, lon: -122.2827 }, // Lynnwood
};

export function getCoordinatesFromZipcode(zipcode) {
  // Return stored coords if available
  if (zipcodeCoords[zipcode]) {
    return zipcodeCoords[zipcode];
  }
  
  // Default to Bothell if unknown
  return { lat: 47.7523, lon: -122.2054 };
}

export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 3959; // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return (R * c).toFixed(1);
}

export function getDistanceToEvent(userZipcode, event) {
  const userCoords = getCoordinatesFromZipcode(userZipcode);
  
  // Use event's lat/lon if available
  if (event.latitude && event.longitude) {
    return calculateDistance(userCoords.lat, userCoords.lon, event.latitude, event.longitude);
  }
  
  // Otherwise try to use event's zipcode
  if (event.zipcode) {
    const eventCoords = getCoordinatesFromZipcode(event.zipcode);
    return calculateDistance(userCoords.lat, userCoords.lon, eventCoords.lat, eventCoords.lon);
  }
  
  return "N/A";
}