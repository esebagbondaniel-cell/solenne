/**
 * All measurements are in METRES.
 * Coordinates: +X = east, +Y = up, +Z = south (street side).
 * The origin is the centre of the courtyard, at garden ground level.
 */
export const DIM = {
  /** Finished floor level above the ground */
  floorLevel: 0.45,
  /** Outer faces of the house */
  house: { minX: -14, maxX: 14, minZ: -12, maxZ: 11 },
  courtyard: { minX: -6, maxX: 6, minZ: -5, maxZ: 5 },
  /** Courtyard paving sits slightly below the interior floor */
  courtyardLevel: 0.3,
  pool: { minX: -3.5, maxX: 3, minZ: -2, maxZ: 2, rim: 0.3 },
  wall: { exterior: 0.3, interior: 0.15, height: 3.4, livingHeight: 4.1 },
  roof: { thickness: 0.3, overhang: 0.8, courtyardOverhang: 0.6 },
  glazing: { mullionSpacing: 1.5, frame: 0.06 },
  terrace: { minX: -6, maxX: 14, minZ: -16, maxZ: -12 },
  parking: { minX: 7, maxX: 14, minZ: 11, maxZ: 17.5, roofHeight: 2.9 },
  plot: { minX: -21, maxX: 21, minZ: -21, maxZ: 21 },
} as const
