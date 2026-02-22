/**
 * Zone Mapper — determines shipping zone from origin/destination.
 *
 * Author: Ravi Krishnan (Logistics team)
 * Last Modified: 2026-03-05
 */

class ZoneMapper {
  constructor() {
    this.zoneMatrix = new Map();
    this.cities = new Map();
  }

  registerCity(name, state, country, pincode) {
    this.cities.set(pincode, { name, state, country, pincode });
  }

  getZone(originPin, destPin) {
    const origin = this.cities.get(originPin);
    const dest = this.cities.get(destPin);

    if (!origin || !dest) return 'national';

    if (origin.pincode === dest.pincode) return 'local';
    if (origin.state === dest.state) return 'regional';
    if (origin.country === dest.country) return 'national';

    const nearCountries = ['LK', 'NP', 'BD', 'MM', 'BT'];
    if (nearCountries.includes(dest.country)) return 'international_near';

    return 'international_far';
  }

  estimateDeliveryDays(zone, speed) {
    const matrix = {
      local: { standard: 2, express: 1, overnight: 1, same_day: 0 },
      regional: { standard: 4, express: 2, overnight: 1, same_day: 1 },
      national: { standard: 7, express: 3, overnight: 2, same_day: null },
      international_near: { standard: 14, express: 7, overnight: 3, same_day: null },
      international_far: { standard: 21, express: 10, overnight: 5, same_day: null },
    };

    const zoneDays = matrix[zone];
    if (!zoneDays) return null;
    return zoneDays[speed] !== undefined ? zoneDays[speed] : null;
  }
}

module.exports = { ZoneMapper };
