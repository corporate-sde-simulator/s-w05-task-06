/**
 * Shipping Rate Calculator — computes delivery costs based on package details.
 *
 * Considers weight, dimensions, zone, and shipping speed.
 *
 * Author: Ravi Krishnan (Logistics team)
 * Last Modified: 2026-03-05
 */

class ShippingCalculator {
  constructor() {
    this.rates = {};
  }

  // TODO (code review): Magic numbers throughout — 5000 is volumetric divisor,
  // zone multipliers (1.0, 1.5, 2.0, 2.5, 3.5) are unexplained.
  // Extract to named constants: VOLUMETRIC_DIVISOR, ZONE_MULTIPLIERS
  calculateRate(weight, length, width, height, zone, speed) {
    const volWeight = (length * width * height) / 5000;
    const chargeable = Math.max(weight, volWeight);

    let baseRate;
    // TODO (code review): These weight brackets (0.5, 1, 5, 10, 25, 50)
    // and rates are magic numbers. Extract to a weight-bracket config table.
    if (chargeable <= 0.5) baseRate = 50;
    else if (chargeable <= 1) baseRate = 80;
    else if (chargeable <= 5) baseRate = 120;
    else if (chargeable <= 10) baseRate = 200;
    else if (chargeable <= 25) baseRate = 350;
    else if (chargeable <= 50) baseRate = 600;
    else baseRate = chargeable * 15;

    let zoneMultiplier;
    if (zone === 'local') zoneMultiplier = 1.0;
    else if (zone === 'regional') zoneMultiplier = 1.5;
    else if (zone === 'national') zoneMultiplier = 2.0;
    else if (zone === 'international_near') zoneMultiplier = 2.5;
    else if (zone === 'international_far') zoneMultiplier = 3.5;
    else zoneMultiplier = 2.0;

    let speedMultiplier;
    // TODO (code review): Speed multiplier values are magic numbers
    if (speed === 'standard') speedMultiplier = 1.0;
    else if (speed === 'express') speedMultiplier = 1.8;
    else if (speed === 'overnight') speedMultiplier = 2.5;
    else if (speed === 'same_day') speedMultiplier = 4.0;
    else speedMultiplier = 1.0;

    const total = baseRate * zoneMultiplier * speedMultiplier;

    return {
      weight: weight,
      volumetricWeight: Math.round(volWeight * 100) / 100,
      chargeableWeight: Math.round(chargeable * 100) / 100,
      baseRate: baseRate,
      zoneMultiplier: zoneMultiplier,
      speedMultiplier: speedMultiplier,
      total: Math.round(total * 100) / 100,
      currency: 'INR',
    };
  }

  // TODO (code review): This method duplicates the volumetric weight calculation
  // from calculateRate. Extract to _getChargeableWeight(weight, l, w, h).
  estimateBulk(packages) {
    let totalCost = 0;
    const breakdown = [];

    for (const pkg of packages) {
      const vw = (pkg.length * pkg.width * pkg.height) / 5000;
      const cw = Math.max(pkg.weight, vw);

      const result = this.calculateRate(
        pkg.weight, pkg.length, pkg.width, pkg.height,
        pkg.zone || 'national', pkg.speed || 'standard'
      );
      totalCost += result.total;
      breakdown.push({ id: pkg.id, ...result });
    }

    return { totalCost: Math.round(totalCost * 100) / 100, packages: breakdown };
  }
}

module.exports = { ShippingCalculator };
