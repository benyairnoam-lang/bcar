const vehicleStyleCompatibility = {
  small: ["small", "medium"],
  medium: ["medium", "small", "large"],
  large: ["large", "medium", "4x4"],
  "4x4": ["4x4", "large"],
};

const makeMaintenanceFactor = {
  Toyota: 0.9,
  Kia: 1,
  Hyundai: 1,
  Tesla: 0.95,
  Skoda: 1.05,
  BYD: 0.95,
  Suzuki: 0.9,
  Nissan: 1,
  MG: 1.05,
  Mazda: 1,
  Mitsubishi: 1.05,
  Geely: 1,
  Renault: 1.2,
  Seat: 1.02,
  Peugeot: 1.18,
  Volkswagen: 1.08,
  Honda: 1,
  Subaru: 1.08,
  Ford: 1.08,
  Opel: 1.12,
  Citroen: 1.22,
  Dacia: 1.05,
  BMW: 1.35,
  Audi: 1.38,
  Mercedes: 1.45,
  Volvo: 1.32,
  Chery: 1.05,
  JAC: 1.03,
  Chevrolet: 1.08,
  Fiat: 1.12,
  Mini: 1.28,
  Lexus: 1.3,
};

function normalizeSearchPreferences(rawPreferences = {}) {
  return {
    budget: Number(rawPreferences.budget) || 0,
    useCase: String(rawPreferences.useCase || ""),
    vehicleStyle: String(rawPreferences.vehicleStyle || ""),
    transmission: String(rawPreferences.transmission || "any"),
    priority: String(rawPreferences.priority || ""),
    maintenanceBudget: String(rawPreferences.maintenanceBudget || "flexible"),
    powertrain: normalizeMultiValue(rawPreferences.powertrain),
    region: normalizeMultiValue(rawPreferences.region),
  };
}

function normalizeMultiValue(value) {
  if (Array.isArray(value)) {
    return value.map((entry) => String(entry));
  }

  if (typeof value === "string" && value) {
    return [value];
  }

  return ["any"];
}

function findMatches(vehicles, dealers, preferences, options = {}) {
  const normalizedPreferences = normalizeSearchPreferences(preferences);
  const budgetSafeVehicles = vehicles
    .map((vehicle) => enrichVehicle(vehicle))
    .filter((vehicle) => vehicle.price <= normalizedPreferences.budget);
  const styleFilteredVehicles = filterVehiclesByStyle(budgetSafeVehicles, normalizedPreferences.vehicleStyle);
  const dealerPriorityBoostById = options.dealerPriorityBoostById || {};

  return styleFilteredVehicles
    .map((vehicle) => {
      const dealer = dealers.find((entry) => Number(entry.id) === Number(vehicle.dealerId));
      return {
        vehicle,
        dealer,
        score: scoreVehicle(vehicle, normalizedPreferences, dealer, dealerPriorityBoostById),
      };
    })
    .filter((match) => Boolean(match.dealer))
    .sort((first, second) => second.score - first.score)
    .slice(0, 5);
}

function filterVehiclesByStyle(candidateVehicles, requestedStyle) {
  const exactStyleMatches = candidateVehicles.filter((vehicle) => vehicle.vehicleStyle === requestedStyle);
  if (exactStyleMatches.length) {
    return exactStyleMatches;
  }

  const compatibleStyles = vehicleStyleCompatibility[requestedStyle] || [requestedStyle];
  return candidateVehicles.filter((vehicle) => compatibleStyles.includes(vehicle.vehicleStyle));
}

function scoreVehicle(vehicle, preferences, dealer, dealerPriorityBoostById = {}) {
  let score = 32;

  if (vehicle.useCase.includes(preferences.useCase)) {
    score += 22;
  }

  if (vehicleStyleCompatibility[preferences.vehicleStyle]?.includes(vehicle.vehicleStyle)) {
    score += vehicle.vehicleStyle === preferences.vehicleStyle ? 16 : 10;
  } else {
    score -= 26;
  }

  if (matchesPowertrain(vehicle, preferences.powertrain)) {
    score += preferences.powertrain.includes("any") ? 8 : 12;
  }

  if (preferences.transmission === "any") {
    score += 6;
  } else if (vehicle.transmission === preferences.transmission) {
    score += 12;
  }

  if (vehicle.priority.includes(preferences.priority)) {
    score += 10;
  }

  if (matchesMaintenanceBudget(vehicle, preferences.maintenanceBudget)) {
    score += 18;
  } else if (preferences.maintenanceBudget === "flexible") {
    score += 8;
  } else {
    score -= 10;
  }

  if (matchesRegion(vehicle, preferences.region)) {
    score += preferences.region.includes("any") ? 7 : 10;
  } else if (isNearbySelectedRegion(vehicle.region, preferences.region)) {
    score += 5;
  }

  const budgetHeadroom = preferences.budget - vehicle.price;
  if (budgetHeadroom > 0) {
    score += Math.min(10, Math.round(budgetHeadroom / 10000));
  }

  if (preferences.priority === "space" && (vehicle.vehicleStyle === "large" || vehicle.vehicleStyle === "4x4")) {
    score += 6;
  }

  if (preferences.useCase === "work" && vehicle.monthlyMaintenanceEstimate <= maintenanceBudgetCap(preferences.maintenanceBudget)) {
    score += 4;
  }

  if (dealer && dealerPriorityBoostById[dealer.id]) {
    score += Number(dealerPriorityBoostById[dealer.id]) || 0;
  }

  return Math.max(1, Math.min(99, Math.round(score)));
}

function isNearbyRegion(vehicleRegion, selectedRegion) {
  const nearbyPairs = [
    ["center", "jerusalem"],
    ["center", "south"],
    ["center", "north"],
  ];

  return nearbyPairs.some(
    ([first, second]) =>
      (vehicleRegion === first && selectedRegion === second) ||
      (vehicleRegion === second && selectedRegion === first)
  );
}

function isNearbySelectedRegion(vehicleRegion, selectedRegions) {
  return selectedRegions.some((selectedRegion) => selectedRegion !== "any" && isNearbyRegion(vehicleRegion, selectedRegion));
}

function matchesPowertrain(vehicle, selectedPowertrains) {
  return selectedPowertrains.includes("any") || selectedPowertrains.includes(vehicle.powertrain);
}

function matchesRegion(vehicle, selectedRegions) {
  return selectedRegions.includes("any") || selectedRegions.includes(vehicle.region);
}

function matchesMaintenanceBudget(vehicle, maintenanceBudget) {
  return vehicle.monthlyMaintenanceEstimate <= maintenanceBudgetCap(maintenanceBudget);
}

function maintenanceBudgetCap(value) {
  return {
    low: 1400,
    medium: 2200,
    high: 3200,
    flexible: Number.POSITIVE_INFINITY,
  }[value];
}

function enrichVehicle(vehicle) {
  const vehicleStyle = vehicle.vehicleStyle || inferVehicleStyle(vehicle);
  const transmission = vehicle.transmission || inferTransmission(vehicle);
  const monthlyMaintenanceEstimate = Number(vehicle.monthlyMaintenanceEstimate) || estimateMonthlyMaintenance(vehicle, vehicleStyle);

  return {
    ...vehicle,
    transmission,
    vehicleStyle,
    monthlyMaintenanceEstimate,
    maintenanceLevel:
      vehicle.maintenanceLevel ||
      (monthlyMaintenanceEstimate <= 1400 ? "low" : monthlyMaintenanceEstimate <= 2200 ? "medium" : "high"),
  };
}

function inferTransmission(vehicle) {
  const likelyManualModels = ["Spark", "Space Star", "C3", "Sandero", "Clio", "Picanto", "i10", "Micra", "Fiesta"];
  if (likelyManualModels.includes(vehicle.model) && Number(vehicle.price) <= 70000) {
    return "manual";
  }

  return "automatic";
}

function inferVehicleStyle(vehicle) {
  const offRoadModels = ["Duster", "XV", "ASX", "Eclipse Cross", "Trailblazer", "Tiggo 8"];
  if (offRoadModels.includes(vehicle.model)) {
    return "4x4";
  }

  if (vehicle.size === "small") {
    return "small";
  }

  if (vehicle.size === "compact") {
    return "medium";
  }

  if (vehicle.size === "family") {
    return Number(vehicle.price) >= 150000 ? "large" : "medium";
  }

  if (vehicle.size === "suv") {
    return Number(vehicle.price) >= 160000 ? "4x4" : "large";
  }

  return "medium";
}

function estimateMonthlyMaintenance(vehicle, vehicleStyle) {
  const baseByStyle = {
    small: 950,
    medium: 1250,
    large: 1650,
    "4x4": 2200,
  };

  const powertrainFactor = {
    petrol: 1,
    hybrid: 1.05,
    electric: 0.9,
    diesel: 1.1,
  };

  const makeFactor = makeMaintenanceFactor[vehicle.make] || 1;
  const vehicleYear = Number(vehicle.year);
  const vehiclePrice = Number(vehicle.price);
  const ageFactor = vehicleYear >= 2023 ? 0.95 : vehicleYear >= 2021 ? 1 : 1.08;
  const yearlyTestFactor = vehicleStyle === "4x4" ? 1.12 : vehicleStyle === "large" ? 1.06 : 1;
  const insuranceFactor = vehiclePrice >= 170000 ? 1.2 : vehiclePrice >= 120000 ? 1.08 : 1;

  const estimate =
    baseByStyle[vehicleStyle] *
    (powertrainFactor[vehicle.powertrain] || 1) *
    makeFactor *
    ageFactor *
    yearlyTestFactor *
    insuranceFactor;

  return Math.round(estimate / 10) * 10;
}

module.exports = {
  enrichVehicle,
  findMatches,
  normalizeSearchPreferences,
};
