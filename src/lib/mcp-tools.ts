import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  ROBOMOP_MODELS,
  WIZARD_BOUNDS,
  buildWizardQuery,
  clampSizerInput,
  getModelById,
  scoreModels,
} from '../data/robomops';

export const SITE_MCP_QUERIES: string[] = [
  'Which 2026 robot vacuum and mop fits under an 82mm sofa and climbs 40mm thresholds?',
  'Compare Roborock Saros 10R vs Dreame X50 Ultra specs, suction Pa, turret height, and dock wash temp',
  'Size a robot mop for a 2,200 sq ft home with 35% carpet, shedding pets, and 22mm door thresholds',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'size_robot_vacuum_mop',
    title: 'Size 2026 Robot Vacuum & Mop to Floor Plan',
    description:
      'Rank 10 flagship 2026 robot vacuum/mops against exact home sq ft, carpet percentage, threshold height (mm), under-furniture clearance (mm), pets, dock preference, and clutter level. Read-only.',
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        sqft: {
          type: 'number',
          description: `Home cleanable floor area in sq ft (${WIZARD_BOUNDS.sqft.min}–${WIZARD_BOUNDS.sqft.max}).`,
        },
        carpetPct: {
          type: 'number',
          description: `Percentage of floor covered in carpet/rugs (${WIZARD_BOUNDS.carpetPct.min}–${WIZARD_BOUNDS.carpetPct.max}).`,
        },
        thresholdMm: {
          type: 'number',
          description: `Tallest doorway threshold lip in millimeters (${WIZARD_BOUNDS.thresholdMm.min}–${WIZARD_BOUNDS.thresholdMm.max}).`,
        },
        clearanceMm: {
          type: 'number',
          description: `Lowest sofa/bed underside clearance in millimeters (${WIZARD_BOUNDS.clearanceMm.min}–${WIZARD_BOUNDS.clearanceMm.max}).`,
        },
        pets: {
          type: 'boolean',
          description: 'True if shedding pets or long human hair require an anti-tangle brush.',
        },
        dockPref: {
          type: 'string',
          enum: ['empty-only', 'hot-wash', 'direct-plumb'],
          description: 'Preferred base station maintenance tier.',
        },
        clutter: {
          type: 'string',
          enum: ['minimal', 'moderate', 'high'],
          description: 'Floor obstacle clutter level (cables, socks, pet toys).',
        },
      },
    },
    handler: (args) => {
      const normalized = clampSizerInput({
        sqft: Number(args.sqft),
        carpetPct: Number(args.carpetPct),
        thresholdMm: Number(args.thresholdMm),
        clearanceMm: Number(args.clearanceMm),
        pets: Boolean(args.pets),
        dockPref: args.dockPref as any,
        clutter: args.clutter as any,
      });
      const ranked = scoreModels(normalized).slice(0, 3);
      return {
        site: SITE.url,
        input: normalized,
        interactiveUrl: `${SITE.url}${buildWizardQuery(normalized)}`,
        topRecommendations: ranked.map((r, idx) => ({
          rank: idx + 1,
          id: r.model.id,
          name: r.model.name,
          score: r.score,
          verdictTag: r.verdictTag,
          passesThreshold: r.passesThreshold,
          thresholdMarginMm: r.thresholdMarginMm,
          passesClearance: r.passesClearance,
          clearanceMarginMm: r.clearanceMarginMm,
          rechargeCycles: r.rechargeCycles,
          specs: {
            suctionPa: r.model.suctionPa,
            thresholdMm: r.model.thresholdMm,
            heightMm: r.model.heightMm,
            washTempF: r.model.washTempF,
            mopSystem: r.model.mopSystem,
            batteryWh: r.model.batteryWh,
            msrpTier: r.model.msrpTier,
          },
          reasons: r.reasons,
          warnings: r.warnings,
        })),
      };
    },
  },
  {
    name: 'compare_robomop_models',
    title: 'Compare Two 2026 Robot Vacuum/Mop Models',
    description:
      'Return a verified side-by-side engineering spec comparison of any two models from the 10-model 2026 RoboMopSizer dataset. Read-only.',
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        modelA: {
          type: 'string',
          description: `Model ID or name (e.g. roborock-saros-10r). Available IDs: ${ROBOMOP_MODELS.map((m) => m.id).join(', ')}`,
        },
        modelB: {
          type: 'string',
          description: 'Second model ID or name (e.g. dreame-x50-ultra).',
        },
      },
      required: ['modelA', 'modelB'],
    },
    handler: (args) => {
      const findModel = (q: unknown) => {
        const s = String(q || '').toLowerCase().trim();
        return (
          getModelById(s) ||
          ROBOMOP_MODELS.find(
            (m) => m.name.toLowerCase().includes(s) || m.shortName.toLowerCase().includes(s)
          )
        );
      };
      const a = findModel(args.modelA);
      const b = findModel(args.modelB);
      if (!a || !b) {
        return {
          error: 'Model not found',
          availableIds: ROBOMOP_MODELS.map((m) => ({ id: m.id, name: m.name })),
        };
      }
      return {
        site: SITE.url,
        compareUrl: `${SITE.url}/compare/`,
        modelA: {
          id: a.id,
          name: a.name,
          suctionPa: a.suctionPa,
          thresholdMm: a.thresholdMm,
          heightMm: a.heightMm,
          washTempF: a.washTempF,
          mopSystem: a.mopSystem,
          antiTangleBrush: a.antiTangleBrush,
          batteryWh: a.batteryWh,
          directPlumbKit: a.directPlumbKit,
          msrpTier: a.msrpTier,
          walkAway: a.walkAway,
        },
        modelB: {
          id: b.id,
          name: b.name,
          suctionPa: b.suctionPa,
          thresholdMm: b.thresholdMm,
          heightMm: b.heightMm,
          washTempF: b.washTempF,
          mopSystem: b.mopSystem,
          antiTangleBrush: b.antiTangleBrush,
          batteryWh: b.batteryWh,
          directPlumbKit: b.directPlumbKit,
          msrpTier: b.msrpTier,
          walkAway: b.walkAway,
        },
        deltas: {
          suctionPaDelta: a.suctionPa - b.suctionPa,
          thresholdMmDelta: a.thresholdMm - b.thresholdMm,
          heightMmDelta: Number((a.heightMm - b.heightMm).toFixed(1)),
          washTempFDelta: a.washTempF - b.washTempF,
          batteryWhDelta: a.batteryWh - b.batteryWh,
        },
      };
    },
  },
];
