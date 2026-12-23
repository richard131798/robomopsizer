export type DockPreference = 'empty-only' | 'hot-wash' | 'direct-plumb';
export type ClutterLevel = 'minimal' | 'moderate' | 'high';
export type MopType = 'roller' | 'dual-spin' | 'vibrating-pad' | 'retracting-pad';

export interface RoboMopModel {
  id: string;
  name: string;
  shortName: string;
  brand: string;
  affiliateSlug: 'roborock' | 'dreame' | 'ecovacs' | 'narwal' | 'eufy' | 'shark' | 'irobot';
  suctionPa: number;
  thresholdMm: number;
  thresholdNote: string;
  heightMm: number;
  turretNote: string;
  washTempF: number;
  mopType: MopType;
  mopSystem: string;
  mopLiftMm: number;
  mopDetachable: boolean;
  antiTangleBrush: boolean;
  brushSystem: string;
  batteryMah: number;
  batteryWh: number;
  singleChargeSqft: number;
  directPlumbKit: boolean;
  dockFootprintIn: string;
  obstacleTier: 1 | 2 | 3; // 3 = flagship dual-RGB/structured light, 2 = solid RGB+LiDAR, 1 = basic
  obstacleSystem: string;
  msrpTier: string;
  bestBadge: string;
  summary: string;
  strengths: string[];
  walkAway: string;
}

export interface SizerInput {
  sqft: number;
  carpetPct: number;
  thresholdMm: number;
  pets: boolean;
  dockPref: DockPreference;
  clearanceMm: number;
  clutter: ClutterLevel;
}

export interface ScoredModel {
  model: RoboMopModel;
  score: number;
  passesThreshold: boolean;
  thresholdMarginMm: number;
  passesClearance: boolean;
  clearanceMarginMm: number;
  rechargeCycles: number;
  verdictTag: string;
  reasons: string[];
  warnings: string[];
}

export const WIZARD_BOUNDS = {
  sqft: { min: 400, max: 4500, step: 50, default: 1600 },
  carpetPct: { min: 0, max: 100, step: 5, default: 25 },
  thresholdMm: { min: 15, max: 40, step: 1, default: 20 },
  clearanceMm: { min: 80, max: 110, step: 1, default: 98 },
} as const;

export const ROBOMOP_MODELS: RoboMopModel[] = [
  {
    id: 'roborock-saros-10r',
    name: 'Roborock Saros 10R',
    shortName: 'Saros 10R',
    brand: 'Roborock',
    affiliateSlug: 'roborock',
    suctionPa: 19000,
    thresholdMm: 40,
    thresholdNote: 'AdaptiLift chassis climbs 30mm single / 40mm double-layer thresholds',
    heightMm: 79.8,
    turretNote: 'StarSight 2.0 solid-state 3D ToF (zero raised LiDAR dome)',
    washTempF: 176,
    mopType: 'dual-spin',
    mopSystem: 'Dual-Spin FlexiArm (auto-detach at dock)',
    mopLiftMm: 10,
    mopDetachable: true,
    antiTangleBrush: true,
    brushSystem: 'DuoDivide split dual-roller (0% SGS hair tangle)',
    batteryMah: 6400,
    batteryWh: 92,
    singleChargeSqft: 2450,
    directPlumbKit: true,
    dockFootprintIn: '15.0 × 18.7 × 18.5 in',
    obstacleTier: 3,
    obstacleSystem: 'StarSight 2.0 3D ToF + VertiBeam lateral laser',
    msrpTier: 'Flagship ($1,500–$1,700 tier)',
    bestBadge: 'Ultra-Slim 79.8mm + 40mm Climb',
    summary:
      'Only 79.8mm tall without a retractable turret while still climbing 40mm thresholds and auto-detaching its mops for high-pile carpet.',
    strengths: [
      'Clears 80–85mm low-profile European sofas and platform beds without losing navigation.',
      '176°F hot-water mop wash dissolves kitchen grease faster than 140°F docks.',
      'DuoDivide split brush prevents long pet and human hair wrap around axle bearings.',
    ],
    walkAway:
      'Skip if you want a continuous self-rinsing roller mop for heavy wet spills or if your budget caps under $1,000.',
  },
  {
    id: 'dreame-x50-ultra',
    name: 'Dreame X50 Ultra',
    shortName: 'Dreame X50 Ultra',
    brand: 'Dreame',
    affiliateSlug: 'dreame',
    suctionPa: 20000,
    thresholdMm: 42,
    thresholdNote: 'ProLeap articulated legs clear 42mm single-step / 60mm dual-step lips',
    heightMm: 89,
    turretNote: 'VersaLift DToF turret retracts from 111mm down to 89mm under furniture',
    washTempF: 176,
    mopType: 'dual-spin',
    mopSystem: 'Dual-Spin MopExtend RoboSwing (auto-detach at dock)',
    mopLiftMm: 10.5,
    mopDetachable: true,
    antiTangleBrush: true,
    brushSystem: 'HyperStream Detangling DuoBrush (dual-cone anti-wrap)',
    batteryMah: 6400,
    batteryWh: 92,
    singleChargeSqft: 2550,
    directPlumbKit: true,
    dockFootprintIn: '13.4 × 18.0 × 23.2 in',
    obstacleTier: 3,
    obstacleSystem: '3D Structured Light + AI RGB Camera + LED fill light',
    msrpTier: 'Flagship ($1,500–$1,750 tier)',
    bestBadge: '20,000 Pa + 42mm ProLeap',
    summary:
      'Highest mechanical threshold climb (42mm single step) and 20,000 Pa airflow paired with an 89mm retracting DToF turret.',
    strengths: [
      'Articulated ProLeap legs conquer thick sunken living-room steps and heavy patio tracks up to 42mm.',
      'Auto-detaches dual spinning pads inside the base before vacuuming thick bedroom carpets.',
      'Retracting VersaLift sensor drops chassis height to 89mm for mid-low sectionals.',
    ],
    walkAway:
      'Skip if your sofa clearance is strictly 80–88mm (Saros 10R fits where the 89mm X50 scrapes) or if you dislike taller 23.2-inch docks.',
  },
  {
    id: 'roborock-qrevo-curv',
    name: 'Roborock Qrevo Curv',
    shortName: 'Qrevo Curv',
    brand: 'Roborock',
    affiliateSlug: 'roborock',
    suctionPa: 18500,
    thresholdMm: 40,
    thresholdNote: 'AdaptiLift chassis lifts front and omni wheel for 30–40mm transitions',
    heightMm: 103,
    turretNote: 'Fixed 103mm top LiDAR turret',
    washTempF: 167,
    mopType: 'dual-spin',
    mopSystem: 'Dual-Spin FlexiArm Mop (10mm auto-lift)',
    mopLiftMm: 10,
    mopDetachable: false,
    antiTangleBrush: true,
    brushSystem: 'DuoDivide Anti-Tangle main brush + FlexiArm Arc side brush',
    batteryMah: 6400,
    batteryWh: 92,
    singleChargeSqft: 2400,
    directPlumbKit: false,
    dockFootprintIn: '17.7 × 17.7 × 17.7 in',
    obstacleTier: 2,
    obstacleSystem: 'Reactive AI RGB Camera + Structured Light',
    msrpTier: 'Upper-Flagship ($1,200–$1,500 tier)',
    bestBadge: '40mm Climb + Rounded Dock',
    summary:
      'Brings Roborock’s 40mm AdaptiLift chassis and 18,500 Pa DuoDivide brush into a lower-profile domed base station below Saros flagship pricing.',
    strengths: [
      'Handles 35–40mm saddle thresholds and medium-pile rugs cleanly with 10mm mop lift.',
      'Zero hair-tangle DuoDivide roller excels in multi-dog and long-hair households.',
      'Domed 17.7-inch-tall dock blends into open-plan living rooms better than boxy towers.',
    ],
    walkAway:
      'Skip if your furniture sits below 104mm clearance, or if you want a built-in direct-plumbing water hookup kit.',
  },
  {
    id: 'ecovacs-deebot-x8-pro-omni',
    name: 'ECOVACS DEEBOT X8 Pro Omni',
    shortName: 'DEEBOT X8 Pro Omni',
    brand: 'ECOVACS',
    affiliateSlug: 'ecovacs',
    suctionPa: 18000,
    thresholdMm: 20,
    thresholdNote: 'Standard 20mm single-threshold climbing drive',
    heightMm: 98,
    turretNote: 'Embedded 98mm dToF radar (no protruding top puck)',
    washTempF: 167,
    mopType: 'roller',
    mopSystem: 'OZMO Roller self-washing continuous roller (16 fresh-water nozzles)',
    mopLiftMm: 10,
    mopDetachable: false,
    antiTangleBrush: true,
    brushSystem: 'ZeroTangle 2.0 triple-V comb roller',
    batteryMah: 6400,
    batteryWh: 92,
    singleChargeSqft: 2350,
    directPlumbKit: true,
    dockFootprintIn: '13.8 × 18.8 × 21.0 in',
    obstacleTier: 3,
    obstacleSystem: 'AIVI 3D 3.0 Omni-Approach + TruEdge 3D edge sensor',
    msrpTier: 'Upper-Flagship ($1,200–$1,450 tier)',
    bestBadge: 'Self-Washing Roller Mop',
    summary:
      'Continuously scrapes dirty water off its high-pressure OZMO Roller mid-run so hardwood and kitchen tiles never get smeared with dirty mop pads.',
    strengths: [
      '4,000 Pa downward roller scrubbing pressure outperforms spinning discs on dried coffee and muddy pawprints.',
      '98mm embedded dToF body clears standard 100mm modern couches without a raised turret.',
      '167°F temperature-controlled hot-water roller washing plus optional auto-drain plumbing kit.',
    ],
    walkAway:
      'Skip if your home has doorways above 20mm or more than 60% thick plush carpet where detachable mop pads stay drier.',
  },
  {
    id: 'eufy-s1-pro',
    name: 'eufy S1 Pro',
    shortName: 'eufy S1 Pro',
    brand: 'eufy',
    affiliateSlug: 'eufy',
    suctionPa: 8000,
    thresholdMm: 20,
    thresholdNote: 'Standard 20mm threshold crossing',
    heightMm: 96,
    turretNote: '96mm recessed dToF navigation (flat square-front silhouette)',
    washTempF: 131,
    mopType: 'roller',
    mopSystem: 'HydroJet Always-Clean roller mop with Eco-Clean Ozone water',
    mopLiftMm: 12,
    mopDetachable: false,
    antiTangleBrush: false,
    brushSystem: 'Standard single rubber-bristle roller (manual detangle needed)',
    batteryMah: 4600,
    batteryWh: 66,
    singleChargeSqft: 1750,
    directPlumbKit: false,
    dockFootprintIn: '15.1 × 18.4 × 26.4 in',
    obstacleTier: 3,
    obstacleSystem: '3D MatrixEye RGB + Active Binocular IR',
    msrpTier: 'Upper-Flagship ($1,200–$1,500 tier)',
    bestBadge: 'Ozonated Tile & Wood Mop',
    summary:
      'Purpose-built for hardwood, LVP, and porcelain tile homes using an onboard 10N downward-pressure roller mop fed with ozonated clean water.',
    strengths: [
      '12mm roller lift plus real-time onboard dirty-water scraper leaves zero streaky film on dark wood.',
      '3D MatrixEye binocular vision avoids charging cables and socks reliably in dim rooms.',
      '96mm flat-top chassis slips under 98–100mm credenzas and low sofas.',
    ],
    walkAway:
      'Skip if you have heavy wall-to-wall carpet (8,000 Pa lags behind 18k+ Pa rivals), long-hair pets requiring zero-tangle rollers, or 25mm+ thresholds.',
  },
  {
    id: 'narwal-freo-z-ultra',
    name: 'Narwal Freo Z Ultra',
    shortName: 'Freo Z Ultra',
    brand: 'Narwal',
    affiliateSlug: 'narwal',
    suctionPa: 12000,
    thresholdMm: 20,
    thresholdNote: 'Standard 20mm threshold clearance',
    heightMm: 109.6,
    turretNote: '109.6mm raised LiDAR dome',
    washTempF: 167,
    mopType: 'dual-spin',
    mopSystem: 'Dual Reuleaux triangular spinning mops with AI DirtSense',
    mopLiftMm: 12,
    mopDetachable: false,
    antiTangleBrush: true,
    brushSystem: 'Zero-Tangling conical floating brush',
    batteryMah: 5200,
    batteryWh: 75,
    singleChargeSqft: 1950,
    directPlumbKit: true,
    dockFootprintIn: '16.3 × 14.6 × 18.2 in',
    obstacleTier: 3,
    obstacleSystem: 'Twin 136° 1080p RGB AI cameras (5mm millimeter avoidance)',
    msrpTier: 'Upper-Mid ($1,000–$1,300 tier)',
    bestBadge: 'Best AI Clutter Avoidance',
    summary:
      'Dual 1080p RGB cameras distinguish wet spills from dry kibble and steer within 5mm of cords, Lego bricks, and pet bowls at whisper-quiet dB.',
    strengths: [
      'Class-leading obstacle recognition for chaotic family rooms with cables, socks, and toys.',
      '167°F adaptive hot-water wash adjusts temperature dynamically for starch vs oil stains.',
      'Conical floating brush slides hair straight off the free end into the dust path.',
    ],
    walkAway:
      'Skip if your furniture clearance is under 110mm (tallest turret in the 2026 class) or if you have 22mm+ doorway lips.',
  },
  {
    id: 'dreame-l40-ultra',
    name: 'Dreame L40 Ultra',
    shortName: 'Dreame L40 Ultra',
    brand: 'Dreame',
    affiliateSlug: 'dreame',
    suctionPa: 11000,
    thresholdMm: 22,
    thresholdNote: '22mm standard spring-suspension climb',
    heightMm: 103.8,
    turretNote: '103.8mm fixed LiDAR turret',
    washTempF: 149,
    mopType: 'dual-spin',
    mopSystem: 'Dual-Spin MopExtend RoboSwing (auto-detach at dock)',
    mopLiftMm: 10.5,
    mopDetachable: true,
    antiTangleBrush: true,
    brushSystem: 'TriCut hair-slicing brush + standard rubber roller included',
    batteryMah: 5200,
    batteryWh: 75,
    singleChargeSqft: 2000,
    directPlumbKit: true,
    dockFootprintIn: '13.4 × 18.0 × 23.2 in',
    obstacleTier: 2,
    obstacleSystem: 'RGB AI Camera + 3D Structured Light',
    msrpTier: 'Upper-Mid ($850–$1,100 tier)',
    bestBadge: 'Value Auto-Detach Mops',
    summary:
      'Delivers flagship mop-detachment, extending side brush, and 149°F hot-water wash at a sharp upper-mid price tier for standard 20–22mm doorways.',
    strengths: [
      'Leaves spinning mop pads behind at the dock so plush carpets stay completely dry.',
      'Extending side brush and swinging mop reach into 90-degree baseboard corners.',
      'Supports Dreame’s optional direct-plumbing auto-water hookup kit.',
    ],
    walkAway:
      'Skip if you have 25–40mm tall thresholds or sofas below 105mm clearance.',
  },
  {
    id: 'roborock-s8-maxv-ultra',
    name: 'Roborock S8 MaxV Ultra',
    shortName: 'S8 MaxV Ultra',
    brand: 'Roborock',
    affiliateSlug: 'roborock',
    suctionPa: 10000,
    thresholdMm: 20,
    thresholdNote: '20mm standard threshold crossing',
    heightMm: 103,
    turretNote: '103mm fixed LiDAR turret',
    washTempF: 140,
    mopType: 'vibrating-pad',
    mopSystem: 'VibraRise 3.0 4,000/min sonic pad + Extra Edge spinning mini-mop',
    mopLiftMm: 20,
    mopDetachable: false,
    antiTangleBrush: true,
    brushSystem: 'DuoRoller Riser dual rubber rollers with hidden hair scrapers',
    batteryMah: 5200,
    batteryWh: 75,
    singleChargeSqft: 2050,
    directPlumbKit: true,
    dockFootprintIn: '16.1 × 16.5 × 18.5 in',
    obstacleTier: 3,
    obstacleSystem: 'Reactive AI 2.0 RGB + 3D Structured Light',
    msrpTier: 'Flagship ($1,400–$1,700 tier)',
    bestBadge: '20mm High Mop Lift',
    summary:
      'Sonic vibrating mop lifts a full 20mm off medium-to-high-pile rugs and ships in a dedicated compact Refill & Drainage plumbed version.',
    strengths: [
      '20mm VibraRise mop clearance keeps medium-pile area rugs dry without returning to the dock.',
      'Dedicated factory-plumbed Refill & Drainage SKU fits inside 12-inch vanity cabinets.',
      'Dual counter-rotating rubber rollers agitate embedded pet dander out of carpet fibers.',
    ],
    walkAway:
      'Skip if you have 25–40mm thresholds (Saros 10R and Qrevo Curv climb twice as high) or want 176°F hot-water pad sanitization.',
  },
  {
    id: 'roomba-combo-10-max',
    name: 'Roomba Combo 10 Max',
    shortName: 'Roomba Combo 10 Max',
    brand: 'iRobot',
    affiliateSlug: 'irobot',
    suctionPa: 7000,
    thresholdMm: 20,
    thresholdNote: '20mm standard carpet/threshold climb',
    heightMm: 87,
    turretNote: '87mm camera-only vSLAM chassis (no LiDAR turret)',
    washTempF: 104,
    mopType: 'retracting-pad',
    mopSystem: 'Fully retracting top-mounted mop arm (zero carpet contact)',
    mopLiftMm: 87,
    mopDetachable: false,
    antiTangleBrush: true,
    brushSystem: 'Dual Multi-Surface rubber extractors',
    batteryMah: 4460,
    batteryWh: 64,
    singleChargeSqft: 1550,
    directPlumbKit: false,
    dockFootprintIn: '15.8 × 20.1 × 17.6 in',
    obstacleTier: 2,
    obstacleSystem: 'PrecisionVision AI front camera (pet waste guarantee)',
    msrpTier: 'Upper-Mid ($950–$1,350 tier)',
    bestBadge: 'Zero-Wet-Rug Retracting Arm',
    summary:
      'Mechanically swings its entire wet mop pad onto the roof of the robot so deep shag and wool rugs never touch a damp cloth, at an 87mm body height.',
    strengths: [
      'Physically impossible to drag wet mop fibers across high-pile wool or shag carpets.',
      '87mm turretless chassis slides under 90mm sofas where 103mm LiDAR robots jam.',
      'Dual rubber extractors deliver reliable carpet agitation with simple parts availability.',
    ],
    walkAway:
      'Skip if you run in pitch-dark rooms (vSLAM camera needs ambient light), have large 2,500+ sq ft floors, or want 167°F hot-water mop sanitization.',
  },
  {
    id: 'shark-powerdetect-nevertouch-pro',
    name: 'Shark PowerDetect NeverTouch Pro',
    shortName: 'Shark NeverTouch Pro',
    brand: 'Shark',
    affiliateSlug: 'shark',
    suctionPa: 6500,
    thresholdMm: 20,
    thresholdNote: 'NeverStuck chassis lift clears 20mm lips and thick rug edges',
    heightMm: 104,
    turretNote: '104mm 360° LiDAR dome',
    washTempF: 140,
    mopType: 'vibrating-pad',
    mopSystem: 'Single lifting wet pad with EdgeDetect air-blast & heated wash',
    mopLiftMm: 12,
    mopDetachable: false,
    antiTangleBrush: true,
    brushSystem: 'Self-Cleaning Anti-Hair Wrap finned brushroll',
    batteryMah: 4800,
    batteryWh: 69,
    singleChargeSqft: 1650,
    directPlumbKit: false,
    dockFootprintIn: '14.9 × 18.8 × 17.5 in',
    obstacleTier: 1,
    obstacleSystem: '3D LiDAR + front IR bumper (no RGB cord camera)',
    msrpTier: 'Mid-Range ($750–$950 tier)',
    bestBadge: 'Bagless 60-Day Value Base',
    summary:
      'Bagless 60-day dust bin and heated pad-washing dock at a mid-range price for tidy, moderate-size homes that want zero recurring dust-bag costs.',
    strengths: [
      'True bagless self-emptying dock eliminates $35–$50/year proprietary dust-bag refills.',
      'NeverStuck suspension lifts the body over uneven rug borders and 20mm transitions.',
      'Simple app setup and widely stocked US replacement filters and pads.',
    ],
    walkAway:
      'Skip if your floor has phone chargers or pet waste (no RGB camera obstacle avoidance), 25mm+ thresholds, or heavy kitchen grease needing roller mops.',
  },
];

export function clampSizerInput(raw: Partial<SizerInput>): SizerInput {
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
  const sqft = clamp(
    Math.round((Number(raw.sqft) || WIZARD_BOUNDS.sqft.default) / WIZARD_BOUNDS.sqft.step) * WIZARD_BOUNDS.sqft.step,
    WIZARD_BOUNDS.sqft.min,
    WIZARD_BOUNDS.sqft.max
  );
  const carpetPct = clamp(
    Math.round((Number(raw.carpetPct ?? WIZARD_BOUNDS.carpetPct.default)) / WIZARD_BOUNDS.carpetPct.step) *
      WIZARD_BOUNDS.carpetPct.step,
    WIZARD_BOUNDS.carpetPct.min,
    WIZARD_BOUNDS.carpetPct.max
  );
  const thresholdMm = clamp(
    Math.round(Number(raw.thresholdMm) || WIZARD_BOUNDS.thresholdMm.default),
    WIZARD_BOUNDS.thresholdMm.min,
    WIZARD_BOUNDS.thresholdMm.max
  );
  const clearanceMm = clamp(
    Math.round(Number(raw.clearanceMm) || WIZARD_BOUNDS.clearanceMm.default),
    WIZARD_BOUNDS.clearanceMm.min,
    WIZARD_BOUNDS.clearanceMm.max
  );
  const dockPref: DockPreference =
    raw.dockPref === 'empty-only' || raw.dockPref === 'direct-plumb' ? raw.dockPref : 'hot-wash';
  const clutter: ClutterLevel =
    raw.clutter === 'minimal' || raw.clutter === 'high' ? raw.clutter : 'moderate';
  return {
    sqft,
    carpetPct,
    thresholdMm,
    pets: Boolean(raw.pets),
    dockPref,
    clearanceMm,
    clutter,
  };
}

export function scoreModels(rawInput: Partial<SizerInput>): ScoredModel[] {
  const input = clampSizerInput(rawInput);
  const hardFloorPct = 100 - input.carpetPct;

  return ROBOMOP_MODELS.map((m) => {
    let score = 68;
    const reasons: string[] = [];
    const warnings: string[] = [];

    const thresholdMarginMm = m.thresholdMm - input.thresholdMm;
    const passesThreshold = thresholdMarginMm >= 0;
    if (passesThreshold) {
      score += thresholdMarginMm >= 15 ? 10 : 6;
      if (input.thresholdMm >= 25) {
        reasons.push(`Clears your ${input.thresholdMm}mm threshold (${m.thresholdMm}mm max climb).`);
      }
    } else {
      score -= Math.min(38, 18 + Math.abs(thresholdMarginMm) * 1.4);
      warnings.push(`Blocked by ${input.thresholdMm}mm threshold (rated ${m.thresholdMm}mm max; ${Math.abs(thresholdMarginMm)}mm short).`);
    }

    const clearanceMarginMm = Number((input.clearanceMm - m.heightMm).toFixed(1));
    const passesClearance = clearanceMarginMm >= 0;
    if (passesClearance) {
      score += clearanceMarginMm >= 8 ? 8 : 5;
      if (input.clearanceMm <= 95) {
        reasons.push(`Fits under your ${input.clearanceMm}mm sofa (${m.heightMm}mm body, +${clearanceMarginMm}mm gap).`);
      }
    } else {
      score -= Math.min(34, 15 + Math.abs(clearanceMarginMm) * 1.3);
      warnings.push(`Too tall for ${input.clearanceMm}mm furniture (${m.heightMm}mm body; needs ${Math.abs(clearanceMarginMm)}mm more gap).`);
    }

    // Floor mix scoring
    if (hardFloorPct >= 75) {
      if (m.mopType === 'roller') {
        score += 11;
        reasons.push(`Continuous self-rinsing roller mop excels on ${hardFloorPct}% hard floors.`);
      } else if (m.washTempF >= 165) {
        score += 7;
        reasons.push(`${m.washTempF}°F hot-water wash keeps pads grease-free across ${hardFloorPct}% hard floors.`);
      }
    } else if (input.carpetPct >= 50) {
      if (m.mopDetachable || m.mopType === 'retracting-pad') {
        score += 10;
        reasons.push(`Keeps ${input.carpetPct}% carpet bone-dry via ${m.mopDetachable ? 'dock mop detachment' : 'top-retracting pad'}.`);
      } else if (m.mopLiftMm >= 15) {
        score += 6;
        reasons.push(`${m.mopLiftMm}mm mop lift clears medium-pile carpet.`);
      } else {
        score -= 5;
        warnings.push(`10–12mm mop lift can graze high-pile carpet on ${input.carpetPct}% carpeted layouts.`);
      }
      if (m.suctionPa >= 18000) score += 6;
      else if (m.suctionPa < 10000) score -= 5;
    } else {
      if (m.suctionPa >= 18000) score += 5;
      if (m.mopDetachable || m.mopLiftMm >= 12) score += 4;
    }

    // Pets & long hair
    if (input.pets) {
      if (m.antiTangleBrush) {
        score += 6;
        reasons.push(`Anti-tangle brush (${m.brushSystem.split('(')[0].trim()}) cuts weekly hair-cutting maintenance.`);
      } else {
        score -= 8;
        warnings.push('Standard roller brush wraps long pet hair and requires manual blade cuts.');
      }
    }

    // Dock preference
    if (input.dockPref === 'direct-plumb') {
      if (m.directPlumbKit) {
        score += 8;
        reasons.push('Supports automated direct-plumbing clean/dirty water hookup.');
      } else {
        score -= 12;
        warnings.push('No official direct-plumbing kit available (manual tank refills only).');
      }
    } else if (input.dockPref === 'hot-wash') {
      if (m.washTempF >= 165) score += 6;
      else if (m.washTempF < 130) score -= 7;
    } else {
      // empty-only prefers value & lower cost tier
      if (m.id === 'shark-powerdetect-nevertouch-pro' || m.id === 'dreame-l40-ultra') {
        score += 7;
        reasons.push('Strong value tier without paying for unused flagship dock plumbing.');
      }
    }

    // Clutter & obstacle avoidance
    if (input.clutter === 'high') {
      if (m.obstacleTier === 3) {
        score += 8;
        reasons.push(`Flagship obstacle vision (${m.obstacleSystem.split('+')[0].trim()}) avoids cords and socks.`);
      } else if (m.obstacleTier === 1) {
        score -= 14;
        warnings.push('No RGB camera — prone to tangling on phone cables and pet toys in cluttered rooms.');
      } else {
        score -= 3;
      }
    }

    // Battery & single-charge coverage
    const rechargeCycles = Math.max(0, Math.ceil(input.sqft / m.singleChargeSqft) - 1);
    if (rechargeCycles === 0) {
      score += 4;
      if (input.sqft >= 2000) {
        reasons.push(`${m.batteryWh} Wh pack finishes ${input.sqft.toLocaleString()} sq ft in one charge.`);
      }
    } else if (rechargeCycles >= 2) {
      score -= 6;
      warnings.push(`Needs ${rechargeCycles} mid-run recharge stops to cover ${input.sqft.toLocaleString()} sq ft.`);
    } else {
      score -= 2;
    }

    const bounded = Math.max(18, Math.min(99, Math.round(score)));
    const verdictTag =
      !passesThreshold || !passesClearance
        ? 'Physical Fit Warning'
        : bounded >= 88
          ? 'Exact Match'
          : bounded >= 76
            ? 'Strong Fit'
            : 'Workable Tradeoff';

    return {
      model: m,
      score: bounded,
      passesThreshold,
      thresholdMarginMm,
      passesClearance,
      clearanceMarginMm,
      rechargeCycles,
      verdictTag,
      reasons: reasons.slice(0, 3),
      warnings: warnings.slice(0, 2),
    };
  }).sort((a, b) => b.score - a.score || b.model.suctionPa - a.model.suctionPa);
}

export function buildWizardQuery(input: SizerInput): string {
  const p = new URLSearchParams({
    sqft: String(input.sqft),
    carpet: String(input.carpetPct),
    threshold: String(input.thresholdMm),
    pets: input.pets ? '1' : '0',
    clearance: String(input.clearanceMm),
    dock: input.dockPref,
    clutter: input.clutter,
  });
  return `/?${p.toString()}#sizer`;
}

export interface CompareMatchup {
  slug: string;
  modelAId: string;
  modelBId: string;
  seoTitle: string; // STRICT <= 57 chars
  h1: string;
  answerFirst: string;
  winnerId: string;
  winnerEdge: string;
  uniqueIntro: string;
  engineeringBreakdown: string[];
  whoShouldSkip: string;
  presetInput: SizerInput;
}

export const COMPARE_MATCHUPS: CompareMatchup[] = [
  {
    slug: 'roborock-saros-10r-vs-dreame-x50-ultra',
    modelAId: 'roborock-saros-10r',
    modelBId: 'dreame-x50-ultra',
    seoTitle: 'Saros 10R vs Dreame X50 Ultra: 2026 Fit Test',
    h1: 'Roborock Saros 10R vs Dreame X50 Ultra (2026)',
    answerFirst:
      'Pick the Roborock Saros 10R if any sofa or platform bed sits between 80mm and 88mm off the floor — its fixed 79.8mm solid-state body fits with zero mechanical moving turret. Pick the Dreame X50 Ultra if you face 42mm single-step door lips or want 20,000 Pa carpet extraction.',
    winnerId: 'roborock-saros-10r',
    winnerEdge: '9.2mm slimmer chassis with zero moving LiDAR turret',
    uniqueIntro:
      'Both 2026 flagships pack 92 Wh batteries, 176°F hot-water dock washing, auto-detaching mops, and 40mm+ climbing hardware. The buying decision comes down to millimeter clearance under low furniture versus single-step threshold geometry.',
    engineeringBreakdown: [
      'Under-Furniture Height: Saros 10R measures 79.8mm permanently via StarSight 2.0 3D ToF; Dreame X50 Ultra drops to 89mm only after retracting its VersaLift DToF dome.',
      'Threshold Climbing: Dreame X50 Ultra clears a 42mm vertical single lip (60mm dual-step) with articulated ProLeap legs; Saros 10R clears 30mm single / 40mm double-layer transitions.',
      'Dock Footprint: Saros 10R stands 18.5 inches tall compared to X50 Ultra’s 23.2-inch tower, making Saros easier to tuck beneath kitchen islands or pantry shelves.',
    ],
    whoShouldSkip:
      'Walk away from both $1,500+ flagships if your doorways are 20mm or lower and your furniture sits above 104mm — the Dreame L40 Ultra delivers auto-detaching mops and direct plumbing for far less.',
    presetInput: { sqft: 2200, carpetPct: 30, thresholdMm: 35, pets: true, dockPref: 'hot-wash', clearanceMm: 85, clutter: 'high' },
  },
  {
    slug: 'roborock-saros-10r-vs-roborock-qrevo-curv',
    modelAId: 'roborock-saros-10r',
    modelBId: 'roborock-qrevo-curv',
    seoTitle: 'Roborock Saros 10R vs Qrevo Curv: 2026 Verdict',
    h1: 'Roborock Saros 10R vs Roborock Qrevo Curv',
    answerFirst:
      'Buy the Roborock Qrevo Curv if your furniture clearance is 105mm+ and you do not need direct plumbing — you keep 40mm AdaptiLift climbing and the DuoDivide 0%-tangle brush while saving a full price tier. Step up to the Saros 10R for 79.8mm clearance, dock mop detachment, and 176°F wash.',
    winnerId: 'roborock-qrevo-curv',
    winnerEdge: 'Same 40mm climb & DuoDivide brush at a lower tier',
    uniqueIntro:
      'Roborock shares its 40mm AdaptiLift chassis and DuoDivide split brush across both machines, creating a clear engineering split: Qrevo Curv trades away solid-state low height (103mm vs 79.8mm) and detachable mops to cut cost.',
    engineeringBreakdown: [
      'Carpet Wetness Control: Saros 10R leaves both mop pads inside the dock before vacuuming thick rugs; Qrevo Curv relies on a 10mm lift that can graze plush pile above 12mm.',
      'Furniture Access: At 79.8mm tall, Saros 10R cleans beneath 82–100mm mid-century couches that physically block the 103mm Qrevo Curv LiDAR puck.',
      'Plumbing & Thermal Wash: Saros 10R hits 176°F water temperature and offers an official auto-drain plumbing kit; Qrevo Curv runs 167°F with manual tanks only.',
    ],
    whoShouldSkip:
      'Skip Qrevo Curv if you have high-pile wool rugs (10mm lift is insufficient) or sofas under 104mm. Skip Saros 10R if your rooms have open 110mm+ clearance and low-pile rugs.',
    presetInput: { sqft: 1900, carpetPct: 35, thresholdMm: 38, pets: true, dockPref: 'hot-wash', clearanceMm: 105, clutter: 'moderate' },
  },
  {
    slug: 'dreame-x50-ultra-vs-ecovacs-deebot-x8-pro-omni',
    modelAId: 'dreame-x50-ultra',
    modelBId: 'ecovacs-deebot-x8-pro-omni',
    seoTitle: 'Dreame X50 Ultra vs ECOVACS X8 Pro Omni (2026)',
    h1: 'Dreame X50 Ultra vs ECOVACS DEEBOT X8 Pro Omni',
    answerFirst:
      'Choose the ECOVACS DEEBOT X8 Pro Omni for 75%+ hardwood or tile floors with sticky kitchen spills — its OZMO Roller continuously scrapes dirty water mid-run. Choose the Dreame X50 Ultra if you have 22–42mm thresholds, thick carpets, or sofas between 89mm and 97mm.',
    winnerId: 'dreame-x50-ultra',
    winnerEdge: '42mm ProLeap climb + detachable mops for mixed homes',
    uniqueIntro:
      'This matchup pits Dreame’s mechanical mobility (42mm legs + 89mm retracting turret + 20,000 Pa) against ECOVACS’s superior hard-floor mopping physics (16-nozzle self-washing OZMO Roller at 4,000 Pa scrub pressure).',
    engineeringBreakdown: [
      'Mop Hygiene Mid-Run: X8 Pro Omni constantly rinses its roller with clean onboard water and scrapes grime into a dirty tank; X50 Ultra spins dual pads until its scheduled dock return.',
      'Threshold & Carpet Capability: X50 Ultra climbs 42mm steps and detaches mops for deep rugs; X8 Pro Omni stops at 20mm lips and lifts its roller only 10mm.',
      'Clearance: X50 Ultra retracts to 89mm under beds; X8 Pro Omni stays fixed at 98mm.',
    ],
    whoShouldSkip:
      'Skip X8 Pro Omni in older homes with 25–40mm wooden transition strips. Skip X50 Ultra if your ground floor is 90% porcelain tile where continuous roller scrubbing matters most.',
    presetInput: { sqft: 2000, carpetPct: 20, thresholdMm: 20, pets: true, dockPref: 'hot-wash', clearanceMm: 99, clutter: 'moderate' },
  },
  {
    slug: 'ecovacs-deebot-x8-pro-omni-vs-eufy-s1-pro',
    modelAId: 'ecovacs-deebot-x8-pro-omni',
    modelBId: 'eufy-s1-pro',
    seoTitle: 'ECOVACS X8 Pro Omni vs eufy S1 Pro Roller Test',
    h1: 'ECOVACS DEEBOT X8 Pro Omni vs eufy S1 Pro',
    answerFirst:
      'Buy the ECOVACS DEEBOT X8 Pro Omni for faster vacuuming, pet hair, and hot-water sanitization — it delivers 18,000 Pa (vs 8,000 Pa), ZeroTangle 2.0 brush, 167°F wash, and a 92 Wh battery. Buy the eufy S1 Pro only if you want onboard ozonated cold-water disinfection and 2mm extra roller lift.',
    winnerId: 'ecovacs-deebot-x8-pro-omni',
    winnerEdge: '2.25× suction, 167°F wash, and ZeroTangle pet brush',
    uniqueIntro:
      'Both machines replace spinning mop discs with true self-scraping roller mops, eliminating dirty-water streaking on dark wood and tile. Yet under the hood, their vacuuming power, battery capacity, and hair handling diverge sharply.',
    engineeringBreakdown: [
      'Airflow & Pet Hair: X8 Pro Omni pulls 18,000 Pa through a ZeroTangle 2.0 V-comb brush; eufy S1 Pro peaks at 8,000 Pa with a standard roller that catches long hair.',
      'Sanitization Approach: X8 Pro Omni washes its roller at 167°F and supports direct plumbing; eufy S1 Pro washes at 131°F and relies on electrolytic ozone water.',
      'Single-Charge Range: 92 Wh in the X8 Pro Omni covers ~2,350 sq ft vs ~1,750 sq ft from eufy’s 66 Wh pack.',
    ],
    whoShouldSkip:
      'Skip both roller-mop flagships if your floor plan exceeds 55% plush carpet or has 25mm+ raised doorways.',
    presetInput: { sqft: 1700, carpetPct: 10, thresholdMm: 18, pets: true, dockPref: 'hot-wash', clearanceMm: 99, clutter: 'moderate' },
  },
  {
    slug: 'roborock-qrevo-curv-vs-dreame-l40-ultra',
    modelAId: 'roborock-qrevo-curv',
    modelBId: 'dreame-l40-ultra',
    seoTitle: 'Roborock Qrevo Curv vs Dreame L40 Ultra (2026)',
    h1: 'Roborock Qrevo Curv vs Dreame L40 Ultra',
    answerFirst:
      'Pick the Roborock Qrevo Curv for 25–40mm thresholds, 18,500 Pa carpet suction, and zero-tangle DuoDivide brushing. Pick the Dreame L40 Ultra if your doors are ≤22mm and you want dock-detachable mops plus optional direct-plumbing hookup at a lower upper-mid tier.',
    winnerId: 'roborock-qrevo-curv',
    winnerEdge: '40mm chassis lift + 92 Wh battery for larger layouts',
    uniqueIntro:
      'At nearly identical ~103mm chassis heights, these two dual-spin workhorses represent the upper-mid versus upper-flagship sweet spot for standard-clearance homes.',
    engineeringBreakdown: [
      'Threshold Engineering: Qrevo Curv lifts its chassis over 40mm transitions; L40 Ultra maxes out at 22mm.',
      'Carpet Protection: L40 Ultra physically drops its mop pads at the dock for 0% carpet dampness; Qrevo Curv relies on a 10mm pad lift.',
      'Battery & Plumbing: Qrevo Curv packs 92 Wh (2,400 sq ft range) without plumbing; L40 Ultra packs 75 Wh (2,000 sq ft) with an available water-line hookup kit.',
    ],
    whoShouldSkip:
      'Skip both if you need under-sofa clearance below 104mm — choose Saros 10R (79.8mm) or Dreame X50 Ultra (89mm) instead.',
    presetInput: { sqft: 1800, carpetPct: 40, thresholdMm: 22, pets: true, dockPref: 'hot-wash', clearanceMm: 106, clutter: 'moderate' },
  },
  {
    slug: 'narwal-freo-z-ultra-vs-dreame-x50-ultra',
    modelAId: 'narwal-freo-z-ultra',
    modelBId: 'dreame-x50-ultra',
    seoTitle: 'Narwal Freo Z Ultra vs Dreame X50 Ultra (2026)',
    h1: 'Narwal Freo Z Ultra vs Dreame X50 Ultra',
    answerFirst:
      'Choose the Dreame X50 Ultra for 90%+ of homes — it climbs 42mm vs 20mm, fits under 89mm vs 110mm furniture, and detaches its mops for rugs. Choose the Narwal Freo Z Ultra only for open-clearance, clutter-heavy homes where ultra-quiet operation and twin-RGB spill avoidance take priority.',
    winnerId: 'dreame-x50-ultra',
    winnerEdge: '20.6mm slimmer + 22mm higher threshold climb',
    uniqueIntro:
      'Narwal built the Freo Z Ultra around dual 136° 1080p AI cameras and whisper-quiet floor care, while Dreame engineered the X50 Ultra around brute physical geometry and 20,000 Pa airflow.',
    engineeringBreakdown: [
      'Furniture Clearance: Freo Z Ultra’s 109.6mm LiDAR dome blocks low beds and sofas; X50 Ultra retracts to 89mm.',
      'Clutter Intelligence: Freo Z Ultra’s dual RGB cameras identify wet spills vs dry kibble and steer within 5mm of stray cables without bumping.',
      'Threshold & Power: X50 Ultra brings 20,000 Pa and 42mm ProLeap legs vs Freo Z Ultra’s 12,000 Pa and 20mm climb.',
    ],
    whoShouldSkip:
      'Skip Freo Z Ultra if your sofas sit below 110mm or if you have 22mm+ bathroom or patio lips.',
    presetInput: { sqft: 1650, carpetPct: 25, thresholdMm: 20, pets: true, dockPref: 'hot-wash', clearanceMm: 110, clutter: 'high' },
  },
  {
    slug: 'roborock-s8-maxv-ultra-vs-roborock-saros-10r',
    modelAId: 'roborock-s8-maxv-ultra',
    modelBId: 'roborock-saros-10r',
    seoTitle: 'Roborock S8 MaxV Ultra vs Saros 10R (2026)',
    h1: 'Roborock S8 MaxV Ultra vs Roborock Saros 10R',
    answerFirst:
      'Buy the Roborock Saros 10R over the older S8 MaxV Ultra architecture in almost every scenario: it is 23.2mm thinner (79.8mm vs 103mm), climbs twice as high (40mm vs 20mm), washes 36°F hotter (176°F vs 140°F), and delivers 19,000 Pa vs 10,000 Pa.',
    winnerId: 'roborock-saros-10r',
    winnerEdge: '23.2mm thinner, 2× climb, 19,000 Pa, and 176°F wash',
    uniqueIntro:
      'Comparing Roborock’s sonic-pad flagship against its next-generation StarSight 2.0 Saros 10R shows how fast robot mop mechanics jumped in 2026.',
    engineeringBreakdown: [
      'Chassis Geometry: Saros 10R drops to 79.8mm with 40mm AdaptiLift climbing; S8 MaxV Ultra remains 103mm tall with a 20mm climb ceiling.',
      'Mop vs Rug Handling: S8 MaxV Ultra lifts its VibraRise sonic pad 20mm in-place; Saros 10R leaves spinning pads behind at the dock for true 0% rug contact.',
      'Cabinet Plumbing: S8 MaxV Ultra still offers a compact factory-plumbed Refill & Drainage SKU if you specifically need an ultra-short 12-inch under-vanity dock.',
    ],
    whoShouldSkip:
      'Only pick S8 MaxV Ultra if you find a deep clearance markdown and specifically want the 12-inch-tall factory-plumbed cabinet dock.',
    presetInput: { sqft: 2100, carpetPct: 30, thresholdMm: 25, pets: true, dockPref: 'direct-plumb', clearanceMm: 86, clutter: 'high' },
  },
  {
    slug: 'eufy-s1-pro-vs-narwal-freo-z-ultra',
    modelAId: 'eufy-s1-pro',
    modelBId: 'narwal-freo-z-ultra',
    seoTitle: 'eufy S1 Pro vs Narwal Freo Z Ultra: 2026 Test',
    h1: 'eufy S1 Pro vs Narwal Freo Z Ultra',
    answerFirst:
      'Pick the eufy S1 Pro for 80%+ tile or hardwood homes with low 97–108mm furniture where continuous roller mopping beats spinning discs. Pick the Narwal Freo Z Ultra for shedding pets, clutter-heavy floors, 167°F hot-water sanitization, and direct-plumbing support.',
    winnerId: 'narwal-freo-z-ultra',
    winnerEdge: 'Zero-tangle brush, 12,000 Pa, and 167°F wash',
    uniqueIntro:
      'Both models prioritize floor polish and strong camera obstacle avoidance over extreme threshold climbing (both cap at 20mm), yet their mopping mechanics and pet-hair handling are opposites.',
    engineeringBreakdown: [
      'Mop Mechanism: eufy S1 Pro uses an onboard self-scraping HydroJet roller with ozonated water; Narwal spins dual triangular pads washed at 167°F in the dock.',
      'Pet Hair & Suction: Narwal pairs 12,000 Pa with a conical zero-tangling brush; eufy’s 8,000 Pa standard roller wraps long hair quickly.',
      'Height Clearance: eufy S1 Pro’s 96mm recessed dToF body fits under couches that block Narwal’s 109.6mm dome.',
    ],
    whoShouldSkip:
      'Skip both if you have 22–40mm thresholds or more than 50% thick carpet.',
    presetInput: { sqft: 1500, carpetPct: 15, thresholdMm: 18, pets: true, dockPref: 'hot-wash', clearanceMm: 100, clutter: 'high' },
  },
  {
    slug: 'dreame-l40-ultra-vs-shark-powerdetect-nevertouch-pro',
    modelAId: 'dreame-l40-ultra',
    modelBId: 'shark-powerdetect-nevertouch-pro',
    seoTitle: 'Dreame L40 Ultra vs Shark NeverTouch Pro (2026)',
    h1: 'Dreame L40 Ultra vs Shark PowerDetect NeverTouch Pro',
    answerFirst:
      'Buy the Dreame L40 Ultra for cluttered floors, thick rugs, or pet cables — it adds RGB AI obstacle avoidance, dock-detachable spinning mops, 11,000 Pa airflow, and optional direct plumbing. Buy the Shark NeverTouch Pro strictly for a bagless 60-day dust bin at a lower mid-range price.',
    winnerId: 'dreame-l40-ultra',
    winnerEdge: 'RGB cord avoidance + detachable mops + 11,000 Pa',
    uniqueIntro:
      'This is the classic value-tier decision: Shark’s zero-bag ownership cost versus Dreame’s flagship-derived navigation and mop detachment.',
    engineeringBreakdown: [
      'Obstacle Avoidance: L40 Ultra uses an RGB AI camera + 3D structured light to dodge cords; Shark relies on LiDAR + bumper contact and swallows loose charging cables.',
      'Carpet Dryness: L40 Ultra detaches its mop pads inside the dock; Shark lifts a single wet pad 12mm.',
      'Consumables Cost: Shark’s bagless 60-day base requires zero replacement dust bags; L40 Ultra uses disposable 3.2L bags.',
    ],
    whoShouldSkip:
      'Skip Shark NeverTouch Pro if you leave phone chargers, pet bowls, or socks on the floor. Skip L40 Ultra if you refuse to buy replacement dust bags.',
    presetInput: { sqft: 1300, carpetPct: 35, thresholdMm: 18, pets: true, dockPref: 'empty-only', clearanceMm: 106, clutter: 'moderate' },
  },
  {
    slug: 'roomba-combo-10-max-vs-roborock-qrevo-curv',
    modelAId: 'roomba-combo-10-max',
    modelBId: 'roborock-qrevo-curv',
    seoTitle: 'Roomba Combo 10 Max vs Roborock Qrevo Curv',
    h1: 'Roomba Combo 10 Max vs Roborock Qrevo Curv',
    answerFirst:
      'Choose the Roborock Qrevo Curv for faster LiDAR mapping, dark-room runs, 40mm threshold climbing, 18,500 Pa suction, and 167°F hot-water mop washing. Choose the Roomba Combo 10 Max only if you own thick high-pile wool rugs that need a top-retracting dry mop arm or 88–102mm sofas.',
    winnerId: 'roborock-qrevo-curv',
    winnerEdge: '18,500 Pa, 40mm climb, 167°F wash, and dark-room LiDAR',
    uniqueIntro:
      'iRobot’s retracting roof-arm solves wet-rug anxiety completely, but Qrevo Curv outclasses it in navigation speed, threshold climb, thermal mop washing, and battery runtime.',
    engineeringBreakdown: [
      'Navigation & Speed: Qrevo Curv maps in minutes with 360° LiDAR in total darkness; Roomba’s vSLAM camera requires lights on and takes longer on 1,800+ sq ft floors.',
      'Carpet Protection: Roomba swings its pad completely onto its top shell (zero rug contact); Qrevo Curv lifts spinning pads 10mm.',
      'Mop Hygiene: Qrevo Curv washes pads at 167°F; Roomba Combo 10 Max washes with ambient-to-warm water only.',
    ],
    whoShouldSkip:
      'Skip Roomba Combo 10 Max if you run schedules overnight in dark rooms or have 25mm+ doorways. Skip Qrevo Curv if you have 20mm+ shag rugs.',
    presetInput: { sqft: 1600, carpetPct: 60, thresholdMm: 20, pets: true, dockPref: 'hot-wash', clearanceMm: 95, clutter: 'moderate' },
  },
  {
    slug: 'ecovacs-deebot-x8-pro-omni-vs-roborock-s8-maxv-ultra',
    modelAId: 'ecovacs-deebot-x8-pro-omni',
    modelBId: 'roborock-s8-maxv-ultra',
    seoTitle: 'ECOVACS X8 Pro Omni vs Roborock S8 MaxV Ultra',
    h1: 'ECOVACS DEEBOT X8 Pro Omni vs Roborock S8 MaxV Ultra',
    answerFirst:
      'Pick the ECOVACS DEEBOT X8 Pro Omni for hardwood and tile homes — its self-washing OZMO Roller, 18,000 Pa airflow, 167°F wash, and 92 Wh battery beat the S8 MaxV Ultra across wet-spill cleaning. Pick the S8 MaxV Ultra only for 50%+ medium-pile carpet needing a 20mm mop lift.',
    winnerId: 'ecovacs-deebot-x8-pro-omni',
    winnerEdge: 'Self-washing OZMO Roller + 18,000 Pa + 98mm body',
    uniqueIntro:
      'Both models share a 20mm threshold limit and direct-plumbing support, making the choice a clean mechanical split between continuous roller mopping and high-lift sonic pad mopping.',
    engineeringBreakdown: [
      'Wet Spill Performance: X8 Pro Omni continuously extracts dirty water from its roller; S8 MaxV Ultra vibrates a single cloth until it returns to base.',
      'Rug Clearance: S8 MaxV Ultra lifts its VibraRise pad 20mm vs 10mm on X8 Pro Omni, keeping medium-pile area rugs drier.',
      'Endurance & Height: X8 Pro Omni runs 92 Wh in a 98mm turretless frame; S8 MaxV Ultra runs 75 Wh at 103mm.',
    ],
    whoShouldSkip:
      'Skip both if your home has 25–40mm thresholds — Saros 10R or Dreame X50 Ultra are mandatory there.',
    presetInput: { sqft: 2000, carpetPct: 25, thresholdMm: 18, pets: true, dockPref: 'direct-plumb', clearanceMm: 100, clutter: 'moderate' },
  },
  {
    slug: 'shark-powerdetect-nevertouch-pro-vs-roomba-combo-10-max',
    modelAId: 'shark-powerdetect-nevertouch-pro',
    modelBId: 'roomba-combo-10-max',
    seoTitle: 'Shark NeverTouch Pro vs Roomba Combo 10 Max',
    h1: 'Shark PowerDetect NeverTouch Pro vs Roomba Combo 10 Max',
    answerFirst:
      'Pick the Roomba Combo 10 Max if you have thick shag rugs, phone cables on the floor, or 88–103mm low sofas. Pick the Shark NeverTouch Pro if you want dark-room LiDAR navigation, 140°F heated pad washing, and a bagless 60-day dust bin for less money.',
    winnerId: 'shark-powerdetect-nevertouch-pro',
    winnerEdge: '360° LiDAR, 140°F pad wash, and bagless 60-day dock',
    uniqueIntro:
      'US retail buyers frequently cross-shop Shark and iRobot side by side. Their tradeoffs are stark: Shark delivers faster LiDAR mapping and heated mop washing, while iRobot delivers camera obstacle avoidance and a fully retracting mop arm.',
    engineeringBreakdown: [
      'Dark-Room Mapping: Shark’s 360° LiDAR runs accurately in pitch darkness; Roomba’s vSLAM camera slows down without lights.',
      'Cord & Pet-Waste Safety: Roomba’s front RGB camera detects cords and pet waste; Shark’s IR bumper pushes through loose cables.',
      'Height & Rugs: Roomba’s 87mm body clears low furniture and retracts its mop 100% off plush rugs; Shark stands 104mm with a 12mm lift.',
    ],
    whoShouldSkip:
      'Skip both if you want 167–176°F hot-water sanitization, 18,000+ Pa airflow, or 40mm threshold climbing.',
    presetInput: { sqft: 1200, carpetPct: 45, thresholdMm: 18, pets: true, dockPref: 'empty-only', clearanceMm: 105, clutter: 'moderate' },
  },
];

export interface RoomScenario {
  slug: string;
  seoTitle: string; // STRICT <= 57 chars
  h1: string;
  badge: string;
  answerFirst: string;
  uniqueIntro: string;
  engineeringChecklist: string[];
  whoShouldSkip: string;
  input: SizerInput;
}

export const ROOM_SCENARIOS: RoomScenario[] = [
  {
    slug: '1500-sqft-hardwood-pets',
    seoTitle: 'Best Robot Mop for 1,500 Sq Ft Hardwood & Pets',
    h1: '1,500 Sq Ft Hardwood & Shedding Pets Sizing Guide',
    badge: '1,500 sq ft · 85% Wood · Pets',
    answerFirst:
      'For a 1,500 sq ft hardwood home with shedding pets, prioritize a continuous roller mop or 167°F+ hot-water dock paired with a certified zero-tangle brush. Both the ECOVACS DEEBOT X8 Pro Omni and Roborock Saros 10R finish 1,500 sq ft in a single charge with zero hair-wrap downtime.',
    uniqueIntro:
      'Hardwood plus shedding pets creates a dual failure mode: spinning pads smear muddy paw oils across wide planks, while standard bristle rollers seize on long fur within 10 days.',
    engineeringChecklist: [
      'Single-charge coverage: Any 75–92 Wh battery clears 1,500 sq ft with 35%+ reserve — no mid-run dock pause needed.',
      'Brush geometry: Demand split dual-rollers (DuoDivide) or V-comb scrapers (ZeroTangle 2.0) to eliminate weekly scissor maintenance.',
      'Thermal sanitization: 167–176°F mop wash breaks down paw grease and pet-bowl residue far better than cold-water docks.',
    ],
    whoShouldSkip:
      'Walk away from 40mm-climbing flagships if every doorway in your 1,500 sq ft layout sits flush at 15–18mm — spend that budget on roller mopping instead.',
    input: { sqft: 1500, carpetPct: 15, thresholdMm: 18, pets: true, dockPref: 'hot-wash', clearanceMm: 95, clutter: 'moderate' },
  },
  {
    slug: 'high-threshold-40mm-rooms',
    seoTitle: 'Robot Vacuums That Climb 40mm Thresholds (2026)',
    h1: 'High-Threshold 40mm Doorway Sizing Guide',
    badge: '40mm Lip · Mechanical Climb',
    answerFirst:
      'Only three 2026 flagships physically clear 40mm thresholds without aftermarket ramps: Dreame X50 Ultra (42mm single-step ProLeap legs), Roborock Saros 10R (40mm AdaptiLift), and Roborock Qrevo Curv (40mm AdaptiLift). Every 20mm-rated robot will stall at the doorway.',
    uniqueIntro:
      'Older hardwood-to-tile transitions, sunken sunrooms, and heavy sliding-door tracks between 25mm and 40mm instantly trap standard 20mm spring-wheel robots.',
    engineeringChecklist: [
      'Measure the vertical rise, not the diagonal slope: a 32mm vertical lip requires Dreame X50 Ultra’s articulated ProLeap legs (42mm single-step).',
      'Double-layer 40mm stepped thresholds (e.g. 22mm + 18mm) are cleared cleanly by both Roborock AdaptiLift models and Dreame X50 Ultra.',
      'Avoid silicone adhesive ramps if possible — they collect pet hair and shift under wheel torque.',
    ],
    whoShouldSkip:
      'Do not buy a 20mm-rated ECOVACS, Narwal, eufy, Shark, or Roomba for a 30–40mm doorway unless you permanently install wooden wedge ramps.',
    input: { sqft: 1800, carpetPct: 30, thresholdMm: 40, pets: false, dockPref: 'hot-wash', clearanceMm: 105, clutter: 'moderate' },
  },
  {
    slug: 'low-clearance-sofa-82mm',
    seoTitle: 'Slim Robot Mops for 82mm Low-Clearance Sofas',
    h1: 'Low-Clearance 82mm Sofa & Bed Sizing Guide',
    badge: '82mm Gap · Zero Turret',
    answerFirst:
      'At 82mm under-sofa clearance, the 79.8mm Roborock Saros 10R is the only 2026 flagship that cleans underneath with a 2.2mm safety margin. Even the retracting-turret Dreame X50 Ultra (89mm) and turretless Roomba Combo 10 Max (87mm) physically cannot enter.',
    uniqueIntro:
      'Modern European sectionals and platform bed frames routinely leave an 80–85mm floor gap — a dust-bunny trap that blocks every 103–110mm LiDAR turret robot on the market.',
    engineeringChecklist: [
      'Check mid-span sag: measure the center of your sofa frame, not just the corner legs, because fabric decking often sags 4–6mm.',
      'Leave at least 2mm vertical buffer above the robot’s rated height so carpet pile does not wedge the top shell against wood slats.',
      'Solid-state 3D ToF (StarSight 2.0) keeps full laser mapping active under dark beds where camera-only robots lose orientation.',
    ],
    whoShouldSkip:
      'Skip 80mm-class premiums if you can simply add 25mm furniture risers to your sofa legs — raising clearance to 107mm unlocks all 10 models.',
    input: { sqft: 1200, carpetPct: 20, thresholdMm: 18, pets: true, dockPref: 'hot-wash', clearanceMm: 82, clutter: 'moderate' },
  },
  {
    slug: 'large-3500-sqft-mixed-floors',
    seoTitle: 'Best Robot Mop for 3,500 Sq Ft Mixed Floors',
    h1: 'Large 3,500 Sq Ft Mixed-Floor Sizing Guide',
    badge: '3,500 sq ft · 92 Wh · Plumbed',
    answerFirst:
      'A 3,500 sq ft floor plan exceeds every robot’s single-charge range, so pick a 92 Wh (6,400 mAh) flagship with auto-detaching mops and direct plumbing: Dreame X50 Ultra or Roborock Saros 10R finish in one quick recharge stop with zero manual water-tank hauling.',
    uniqueIntro:
      'At 3,500 sq ft, a 66 Wh battery triggers 2–3 recharge stops and drains a 4L clean-water tank mid-week. High-capacity 92 Wh packs and plumbed water lines turn daily cleaning into true hands-off automation.',
    engineeringChecklist: [
      'Battery floor: Require 92 Wh (6,400 mAh) to hold recharge interruptions to 1 stop instead of 2–3.',
      'Direct plumbing: A 3,500 sq ft mop schedule consumes 10–14L of water weekly — direct clean/drain plumbing eliminates tank refills.',
      'Zone scheduling: Split bedrooms (carpet, vacuum-only) and living/kitchen (hard floor, vacuum+mop) to cut total runtime by 25%.',
    ],
    whoShouldSkip:
      'Skip 4,460–4,800 mAh models (eufy S1 Pro, Roomba Combo 10 Max, Shark NeverTouch Pro) on 3,000+ sq ft single-level layouts.',
    input: { sqft: 3500, carpetPct: 45, thresholdMm: 22, pets: true, dockPref: 'direct-plumb', clearanceMm: 105, clutter: 'moderate' },
  },
  {
    slug: 'all-tile-kitchen-roller-mop',
    seoTitle: 'Best Roller Robot Mop for All-Tile & Wood Floors',
    h1: 'All-Tile & Hardwood Kitchen Roller-Mop Guide',
    badge: '95% Hard Floor · Roller Mop',
    answerFirst:
      'For 95% tile or hardwood layouts, buy a continuous self-rinsing roller mop: ECOVACS DEEBOT X8 Pro Omni (18,000 Pa + 167°F wash) or eufy S1 Pro (HydroJet + ozone water). Continuous dirty-water scraping beats spinning pads on grout lines and sticky kitchen spills.',
    uniqueIntro:
      'Spinning dual-disc mops carry kitchen oil from the stove to the dining room until their next dock rinse. Roller mops spray fresh water and squeegee grey water off the drum every rotation.',
    engineeringChecklist: [
      'Downward pressure: Roller drums apply concentrated linear scrubbing force that lifts dried espresso and tomato splashes.',
      'No carpet compromise: With only 5% flat bathmats, a 10–12mm roller lift causes zero rug-wetting headaches.',
      'Hot-water rinse: X8 Pro Omni’s 167°F wash breaks down cooking grease faster than 131°F docks.',
    ],
    whoShouldSkip:
      'Skip roller mops if you plan to add thick 15mm+ wool area rugs later or have 25–40mm sunken kitchen steps.',
    input: { sqft: 1400, carpetPct: 5, thresholdMm: 16, pets: false, dockPref: 'hot-wash', clearanceMm: 100, clutter: 'minimal' },
  },
  {
    slug: 'heavy-carpet-75-percent-home',
    seoTitle: 'Best Robot Vacuum Mop for 75% Carpet Homes',
    h1: 'Heavy-Carpet (75%+) Dry-Rug Sizing Guide',
    badge: '75% Carpet · Zero Wet Rugs',
    answerFirst:
      'When 75% of your floor is carpet, never rely on a 10mm mop lift alone — pick a dock-detaching model (Dreame X50 Ultra, Roborock Saros 10R, or Dreame L40 Ultra) or the top-retracting Roomba Combo 10 Max so damp microfiber never touches plush pile.',
    uniqueIntro:
      'Standard 10mm mop lifts drag wet pads across medium- and high-pile bedroom carpet, leaving musty streaks and matted fibers.',
    engineeringChecklist: [
      'Zero-contact mopping: Dock-detachable pads or Roomba’s roof-retracting arm guarantee 100% dry carpet passes.',
      'Airflow priority: On 75% carpet, 18,000–20,000 Pa airflow with dual-roller agitation pulls fine grit out of carpet backing.',
      'Vacuum-first order: Configure your app to vacuum all carpet zones dry before wetting pads for the remaining 25% tile/bath area.',
    ],
    whoShouldSkip:
      'Walk away from roller-mop flagships (eufy S1 Pro, ECOVACS X8 Pro Omni) in 75%-carpet homes — you are paying for wet-mopping hardware you barely use.',
    input: { sqft: 2200, carpetPct: 75, thresholdMm: 20, pets: true, dockPref: 'empty-only', clearanceMm: 105, clutter: 'moderate' },
  },
  {
    slug: 'small-650-sqft-apartment-clutter',
    seoTitle: 'Best Robot Mop for 650 Sq Ft Cluttered Apartments',
    h1: 'Small 650 Sq Ft Cluttered Apartment Sizing Guide',
    badge: '650 sq ft · High Clutter · Compact',
    answerFirst:
      'In a 650 sq ft apartment with tight furniture and charging cords, prioritize slim clearance, compact dock footprint, and flagship RGB/3D obstacle avoidance: Roborock Saros 10R (79.8mm body, 18.5-inch dock) or Dreame X50 Ultra (89mm retracted) avoid cord jams in tight spaces.',
    uniqueIntro:
      'Small apartments rarely challenge battery capacity — instead, they expose weak obstacle avoidance around dining chair legs, power strips, backpack straps, and tight closet corners.',
    engineeringChecklist: [
      'Dock footprint matters: Check dock height and depth (18.5 in on Saros 10R vs 26.4 in on eufy S1 Pro) before clearing wall space.',
      'Tier-3 obstacle vision: Dual-RGB or 3D ToF + structured light prevents daily phone-charger tangles.',
      'Noise floor: Schedule quiet-mode daytime runs while away; 650 sq ft completes in under 40 minutes.',
    ],
    whoShouldSkip:
      'Skip bumper-only LiDAR bots like Shark NeverTouch Pro in cluttered 650 sq ft studios — one loose USB-C cable ends the run.',
    input: { sqft: 650, carpetPct: 25, thresholdMm: 15, pets: false, dockPref: 'hot-wash', clearanceMm: 92, clutter: 'high' },
  },
  {
    slug: 'multi-pet-long-hair-cables',
    seoTitle: 'Best Robot Mop for Multi-Pet Hair & Cables (2026)',
    h1: 'Multi-Pet Long Hair & Floor Clutter Sizing Guide',
    badge: 'Multi-Pet · 0% Hair Wrap · AI',
    answerFirst:
      'Multi-pet homes with shedding fur and floor toys need both a zero-tangle brush AND Tier-3 camera/3D obstacle avoidance. Roborock Saros 10R, Dreame X50 Ultra, and Narwal Freo Z Ultra stop hair wrap while dodging toys, bowls, and pet accidents.',
    uniqueIntro:
      'One golden retriever or two long-hair cats will jam a traditional bristle brush in 48 hours and test every obstacle sensor with chewed toys and water bowls.',
    engineeringChecklist: [
      'Certified zero-tangle brush: DuoDivide (Roborock), HyperStream DuoBrush (Dreame), or conical floating brush (Narwal).',
      'Tier-3 hazard detection: AI RGB + 3D structured light recognizes pet waste and stray leashes before contact.',
      '167–176°F hot-water wash: Sanitizes mop pads after cleaning around litter boxes and feeding mats.',
    ],
    whoShouldSkip:
      'Skip eufy S1 Pro (standard brush wraps long fur) and Shark NeverTouch Pro (no RGB camera for pet waste/cables).',
    input: { sqft: 2100, carpetPct: 35, thresholdMm: 20, pets: true, dockPref: 'hot-wash', clearanceMm: 98, clutter: 'high' },
  },
  {
    slug: 'direct-plumb-luxury-remodel',
    seoTitle: 'Best Direct-Plumb Robot Mops for Remodels (2026)',
    h1: 'Direct-Plumb Built-In Robot Mop Sizing Guide',
    badge: 'Auto-Plumb · Zero Tank Refills',
    answerFirst:
      'For a laundry-room or kitchen toe-kick plumbing hookup, choose a model with an official clean/drain water kit: Roborock Saros 10R, Dreame X50 Ultra, ECOVACS X8 Pro Omni, or Roborock S8 MaxV Ultra (compact 12-inch Refill & Drainage SKU).',
    uniqueIntro:
      'Plumbing a robot mop directly into a 1/4-inch cold-water supply and standpipe drain removes the single biggest chore of robot ownership: hauling 4-liter grey-water tanks twice a week.',
    engineeringChecklist: [
      'Verify cabinet height: S8 MaxV Ultra’s factory-plumbed base fits inside 12–15 inch niches; Saros 10R and X50 Ultra kits need 19–24 inches.',
      'Plan a 1/4-inch shutoff valve + P-trap drain line with a water-leak sensor inside the alcove.',
      'Keep 18 inches of clear floor apron in front of the alcove so the robot aligns onto the charging contacts cleanly.',
    ],
    whoShouldSkip:
      'Skip Roborock Qrevo Curv, eufy S1 Pro, Roomba Combo 10 Max, and Shark NeverTouch Pro — none offer an official direct-plumb kit.',
    input: { sqft: 2800, carpetPct: 20, thresholdMm: 24, pets: false, dockPref: 'direct-plumb', clearanceMm: 90, clutter: 'minimal' },
  },
  {
    slug: 'budget-friendly-1100-sqft-starter',
    seoTitle: 'Best Value Robot Mop for 1,100 Sq Ft Homes',
    h1: 'Value-Tier 1,100 Sq Ft Starter Home Sizing Guide',
    badge: '1,100 sq ft · Value Tier',
    answerFirst:
      'In a tidy 1,100 sq ft home with standard 18mm doorways and 108mm furniture clearance, skip $1,600 flagships. Pick the Dreame L40 Ultra for detachable mops and RGB cord avoidance, or the Shark NeverTouch Pro for a bagless 60-day dust base at a mid-range price.',
    uniqueIntro:
      'You do not need 40mm climbing legs or an 80mm solid-state chassis if your starter home has flat transitions and standard couch legs.',
    engineeringChecklist: [
      'Save $500+ by skipping mechanical leg-lift hardware you will never trigger on 18mm lips.',
      'Decide on dust bags vs bagless: Shark saves $40/year in bags; Dreame L40 Ultra adds RGB cord avoidance and detachable mops.',
      'Both 69–75 Wh batteries clean 1,100 sq ft in one uninterrupted pass with 30%+ charge remaining.',
    ],
    whoShouldSkip:
      'Do not buy a value-tier 104mm model if you plan to buy a low-profile 85mm couch or move into an older home with 30mm thresholds.',
    input: { sqft: 1100, carpetPct: 40, thresholdMm: 18, pets: true, dockPref: 'empty-only', clearanceMm: 108, clutter: 'moderate' },
  },
];

export function getModelById(id: string): RoboMopModel | undefined {
  return ROBOMOP_MODELS.find((m) => m.id === id);
}
