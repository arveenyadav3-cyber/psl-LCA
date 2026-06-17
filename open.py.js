/**
 * Master Parameterized Life Cycle Assessment (LCI/LCIA) Reference Database
 * Aligned with IPCC AR6, ISO 14044, ISO 14083, and GLEC calculation protocols.
 */
const CARBON_TRAIL_DB = {
  "fibers": {
    "Cotton (Organic - GOTS Verified)":         { gwp_mj: 0.045, water_l_kg: 800.0,  ced_mj_kg: 25.0,  sq_bonus: 20 },
    "Cotton (Regenerative - ROC Verified)":     { gwp_mj: 0.032, water_l_kg: 1100.0, ced_mj_kg: 28.0,  sq_bonus: 20 },
    "Cotton (Conventional India Baseline)":     { gwp_mj: 0.082, water_l_kg: 2100.0, ced_mj_kg: 38.0,  sq_bonus: 0  },
    "Polyester (Recycled - GRS Certified)":     { gwp_mj: 0.031, water_l_kg: 15.0,   ced_mj_kg: 35.0,  sq_bonus: 15 },
    "Polyester (Virgin Industrial PET)":        { gwp_mj: 0.076, water_l_kg: 50.0,   ced_mj_kg: 110.0, sq_bonus: 0  },
    "Nylon 6 (Recycled Ocean Net Waste)":       { gwp_mj: 0.042, water_l_kg: 35.0,   ced_mj_kg: 52.0,  sq_bonus: 15 },
    "Viscose Rayon (Birla Liva Baseline)":      { gwp_mj: 0.062, water_l_kg: 600.0,  ced_mj_kg: 80.0,  sq_bonus: 0  },
    "Lyocell (Tencel Closed-Loop Wood Base)":   { gwp_mj: 0.035, water_l_kg: 150.0,  ced_mj_kg: 55.0,  sq_bonus: 15 }
  },
  "yarn_spinning": {
    "Ring Spun Combed Yarn (Premium Fine Count)":     { kwh_kg: 2.45, yield_loss: 0.120 },
    "Ring Spun Carded Yarn (Standard Coarser Count)": { kwh_kg: 1.95, yield_loss: 0.055 },
    "Open-End / Rotor Spun Yarn (High Productivity)": { kwh_kg: 1.40, yield_loss: 0.030 }
  },
  "fabric_formation": {
    "Circular Knitting (Single Jersey / Rib / Interlock)": { kwh_kg: 0.75, yield_loss: 0.015 },
    "Air-Jet Shuttleless Weaving (High-Speed Poplin)":       { kwh_kg: 2.60, yield_loss: 0.035 },
    "Heavy-Duty Denim Twill Projectile Weaving Array":     { kwh_kg: 3.10, yield_loss: 0.045 }
  },
  "grids": {
    "Madhya Pradesh Grid (MP Baseline Local)":       { gwp_kwh: 0.84, ced_mj_kwh: 3.6 },
    "Tamil Nadu State Grid (TNEB High Wind Mix)":    { gwp_kwh: 0.76, ced_mj_kwh: 3.6 },
    "100% On-Site Solar PPA Offtake Architecture":  { gwp_kwh: 0.02, ced_mj_kwh: 3.6 }
  },
  "fuels": {
    "Indonesian Bituminous Steam Coal":   { gwp_mj: 0.095, ced_factor: 1.05 },
    "Regulated Natural Gas Pipeline Mix": { gwp_mj: 0.056, ced_factor: 1.10 },
    "Local Rice Husk Biomass Briquettes":  { gwp_mj: 0.005, ced_factor: 0.15 }
  },
  "garment_marker_efficiency": {
    "Simple Panel Layout (Basic Boxy Crewneck Tee)":    { marker_efficiency: 0.86, sewing_kwh: 0.32 },
    "Collar & Placket Layout (Classic Pique Polo)":      { marker_efficiency: 0.82, sewing_kwh: 0.45 },
    "Deep Pocket & Panel Layout (Streetwear Hoodie)":    { marker_efficiency: 0.77, sewing_kwh: 0.65 },
    "Multi-Component Pattern Layout (Cargo Pant Line)":  { marker_efficiency: 0.74, sewing_kwh: 0.72 }
  },
  "trims_zippers": {
    "No Zipper Component Required":                { wt_kg: 0.00, gwp_per_kg: 0.0 },
    "Recycled Functional Brass Zipper Assembly":    { wt_kg: 0.04, gwp_per_kg: 2.4 },
    "Virgin Heavy-Duty Steel Track Fastener":       { wt_kg: 0.06, gwp_per_kg: 8.1 }
  },
  "trims_packaging": {
    "Polybag Industrial Packing Envelope Only":     { wt_kg: 0.01, gwp_per_kg: 3.2 },
    "Recycled FSC Certified Cardboard Presentation Box": { wt_kg: 0.14, gwp_per_kg: 0.4 }
  },
  "logistics_global_trade_lanes": {
    "Rotterdam Port Hub (Europe Market via Maritime Container)": { mode: "ocean", distance_km: 11800, gwp_tkm: 0.011, ced_tkm: 0.16 },
    "JFK Cargo Terminal Airport (US Market via Air Express Jet)": { mode: "air",   distance_km: 12500, gwp_tkm: 0.602, ced_tkm: 8.52 },
    "Jebel Ali Port Terminal (Middle East Market via Maritime)":  { mode: "ocean", distance_km: 2100,  gwp_tkm: 0.011, ced_tkm: 0.16 }
  },
  "waste_circularity_frameworks": {
    "Zero Waste to Landfill (ZWTL) Audited System Loop":  { sq_bonus: 10 },
    "Industrial Co-Product Open Downgrading":             { sq_bonus: 3  },
    "Unregulated Open Dump / Municipal Trash Route":     { sq_bonus: -10 }
  },
  "facility_social_governance": {
    "SA8000 / WRAP Platinum Full Chain Certification":   { sq_bonus: 10 },
    "Sedex SMETA 4-Pillar Audited Facility Layout":      { sq_bonus: 3  },
    "Statutory Minimal Mandate Compliance (MP Default)": { sq_bonus: -5  }
  }
};

/**
 * Custom Google Sheets Function to calculate product LCA footprints.
 * * @param {number} gsm Fabric grams per square meter.
 * @param {number} area Pattern marker area needed in m2.
 * @param {string} garmentType Dropdown match for garment cutting style template.
 * @param {string} yarnTech Dropdown match for spinning method.
 * @param {string} fabricTech Dropdown match for knitting/weaving construction.
 * @param {string} fiber Choice of raw upstream material variant.
 * @param {string} grid Regional power mix of processing node.
 * @param {string} fuel Dyehouse boiler thermal configuration choice.
 * @param {string} zipper Accessory trim option added.
 * @param {string} packaging Distribution packaging layout selected.
 * @param {string} tradeLane Outbound international shipping route destination.
 * @param {string} wastePlan On-site solid waste management framework tracking.
 * @param {string} socialAudit Factory floor labor governance certification.
 * @return {Array} Horizontal matrix values: Carbon, Water, CED, SQ Score, Asset Badge Class.
 * @customfunction
 */
function CALCULATE_PRODUCT_LCA(gsm, area, garmentType, yarnTech, fabricTech, fiber, grid, fuel, zipper, packaging, tradeLane, wastePlan, socialAudit) {
  try {
    // 1. Resolve Profile Selection Ingestion Checks
    const garment = CARBON_TRAIL_DB.garment_marker_efficiency[garmentType];
    const yarn = CARBON_TRAIL_DB.yarn_spinning[yarnTech];
    const fabric = CARBON_TRAIL_DB.fabric_formation[fabricTech];
    const fibProfile = CARBON_TRAIL_DB.fibers[fiber];
    const gridProfile = CARBON_TRAIL_DB.grids[grid];
    const fuelProfile = CARBON_TRAIL_DB.fuels[fuel];
    const zipProfile = CARBON_TRAIL_DB.trims_zippers[zipper];
    const packProfile = CARBON_TRAIL_DB.trims_packaging[packaging];
    const laneProfile = CARBON_TRAIL_DB.logistics_global_trade_lanes[tradeLane];
    const wasteProfile = CARBON_TRAIL_DB.waste_circularity_frameworks[wastePlan];
    const socialProfile = CARBON_TRAIL_DB.facility_social_governance[socialAudit];

    if (!garment || !yarn || !fabric || !fibProfile || !gridProfile || !fuelProfile || !zipProfile || !packProfile || !laneProfile || !wasteProfile || !socialProfile) {
      return [["Error: Parameter selection string mismatch. Check LCI dropdown dictionary keys."]];
    }

    // 2. Linear Mass Balance Propagation Engine
    const netFabricWeightKg = (gsm * area) / 1000.0;
    const totalPackedWeightKg = netFabricWeightKg + zipProfile.wt_kg + packProfile.wt_kg;
    const massMetricTons = totalPackedWeightKg / 1000.0; // <-- CamelCase baseline reference

    const fabricDemandT1 = netFabricWeightKg / garment.marker_efficiency;
    const fabricDemandT2 = fabricDemandT1 / (1.0 - fabric.yield_loss);
    const fiberDemandT4  = fabricDemandT2 / (1.0 - yarn.yield_loss);

    // 3. Stepwise LCIA Attribution Algorithms
    // Tier 4 Cultivation
    const t4_co2 = fibProfile.gwp_mj * fibProfile.ced_mj_kg * fiberDemandT4;
    const t4_water = fibProfile.water_l_kg * fiberDemandT4;
    const t4_ced = fibProfile.ced_mj_kg * fiberDemandT4;

    // Tier 3 Spinning
    const t3_co2 = (yarn.kwh_kg * gridProfile.gwp_kwh) * fabricDemandT2;
    const t3_ced = (yarn.kwh_kg * gridProfile.ced_mj_kwh) * fabricDemandT2;

    // Tier 2 Knitting / Weaving & Thermal Finishing
    const t2_co2_elec = (fabric.kwh_kg * gridProfile.gwp_kwh) * fabricDemandT1;
    const t2_co2_thermal = (20.0 * fuelProfile.gwp_mj) * fabricDemandT1;
    const t2_co2 = t2_co2_elec + t2_co2_thermal;
    const t2_water = 60.0 * fabricDemandT1;
    const t2_ced = ((fabric.kwh_kg * gridProfile.ced_mj_kwh) + (20.0 * fuelProfile.ced_factor)) * fabricDemandT1;

    // Tier 1 Cut & Sew Assembly
    const t1_co2 = garment.sewing_kwh * gridProfile.gwp_kwh;
    const t1_ced = garment.sewing_kwh * gridProfile.ced_mj_kwh;

    // Accessories Hardware & Packaging Loops
    const trims_co2 = (zipProfile.wt_kg * zipProfile.gwp_per_kg) + (packProfile.wt_kg * packProfile.gwp_per_kg);
    const trims_ced = 110.0 * (zipProfile.wt_kg + packProfile.wt_kg);
    const trims_water = 50.0 * (zipProfile.wt_kg + packProfile.wt_kg);

    // Logistics Corridor Routing (Inland Road Feeder 580km + Export Shipping Lane)
    const inlandTkm = massMetricTons * 580.0; // <-- Fixed from snake_case mismatch
    const inland_co2 = inlandTkm * 1.30 * 0.065; 
    const inland_ced = inlandTkm * 1.30 * 0.92;

    const globalTkm = massMetricTons * laneProfile.distance_km; // <-- Fixed from snake_case mismatch
    const global_co2 = globalTkm * laneProfile.gwp_tkm;
    const global_ced = globalTkm * laneProfile.ced_tkm;

    // 4. Cumulative Aggregations
    const totalGwp = t4_co2 + t3_co2 + t2_co2 + t1_co2 + trims_co2 + inland_co2 + global_co2;
    const totalWater = t4_water + t2_water + trims_water;
    const totalCed = t4_ced + t3_ced + t2_ced + t1_ced + trims_ced + inland_ced + global_ced;

    // 5. Multi-Criteria Sustainability Quotient (SQ) Scoring Protocol
    const gwpPerKg = totalGwp / totalPackedWeightKg;
    const h2oPerKg = totalWater / totalPackedWeightKg;
    const cedPerKg = totalCed / totalPackedWeightKg;

    const scoreGwp = Math.max(0.0, (1.0 - (gwpPerKg / 28.0)) * 30.0);
    const scoreH2o = Math.max(0.0, (1.0 - (h2oPerKg / 2500.0)) * 20.0);
    const scoreCed = Math.max(0.0, (1.0 - (cedPerKg / 350.0)) * 20.0);
    const scoreOps = fibProfile.sq_bonus + wasteProfile.sq_bonus + socialProfile.sq_bonus;

    const sustainabilityQuotient = Math.min(100, Math.max(0, Math.round(scoreGwp + scoreH2o + scoreCed + scoreOps)));

    // Asset Certification Badge Assignment
    let classLabel = "BRONZE CLASS";
    if (sustainabilityQuotient >= 85) classLabel = "PLATINUM CLASS";
    else if (sustainabilityQuotient >= 70) classLabel = "GOLD CLASS";
    else if (sustainabilityQuotient >= 50) classLabel = "SILVER CLASS";

    return [[
      Number(totalGwp.toFixed(3)), 
      Number((totalWater / 1000.0).toFixed(3)), 
      Number(totalCed.toFixed(1)), 
      sustainabilityQuotient, 
      classLabel
    ]];

  } catch(err) {
    return [["Error execution: " + err.message]];
  }
}