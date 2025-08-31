// Example: using geofire-common if needed
import * as geofire from "geofire-common";

export function createGeohash(lat, lng) {
  return geofire.geohashForLocation([lat, lng]);
}
