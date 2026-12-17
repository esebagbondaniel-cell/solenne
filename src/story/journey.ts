/**
 * The cinematic journey. Edit camera positions and text here.
 * Coordinates are the model's own metres: +X east, +Y up, +Z south.
 */
export interface Waypoint {
  position: [number, number, number]
  target: [number, number, number]
  /** Lens angle: wider indoors */
  fov: number
  /** Outdoor shots pull back on narrow screens so the house stays in frame */
  outdoor?: boolean
}

export interface Stop {
  id: string
  chapter: 1 | 2 | 3 | 4 | 5
  /** Camera resting position for this stop */
  shot: Waypoint
  /** Waypoints travelled through on the way here from the previous stop */
  via: Waypoint[]
  /** Relative length of the scroll for the journey to this stop */
  length: number
  eyebrow: string
  title: string
  text: string
}

export const CHAPTERS = ['Exterior reveal', 'The approach', 'The courtyard', 'Interiors', 'Final perspective']

const wp = (position: Waypoint['position'], target: Waypoint['target'], fov = 62): Waypoint => ({ position, target, fov })
const out = (position: Waypoint['position'], target: Waypoint['target'], fov = 38): Waypoint => ({ position, target, fov, outdoor: true })

export const STOPS: Stop[] = [
  {
    id: 'exterior',
    chapter: 1,
    // Same position as the "Exterior" button in config/views.ts
    shot: out([31, 25, 39], [0, 0, 0]),
    via: [],
    length: 0,
    eyebrow: 'Architecture & Living',
    title: 'A different perspective on living.',
    text: 'A contemporary residence shaped by space, light and the art of refined living.',
  },
  {
    id: 'approach',
    chapter: 2,
    via: [out([17, 10, 34], [0, 1, 6], 40), out([5, 3.6, 27], [0, 1.8, 11], 44)],
    shot: out([0.1, 2.3, 19], [0, 2.1, 11], 46),
    length: 1.5,
    eyebrow: 'The approach',
    title: 'Arrival, considered.',
    text: 'Travertine, dark bronze and a full-height oak door, framed by two concrete blades.',
  },
  {
    id: 'courtyard-eye',
    chapter: 3,
    via: [wp([0.1, 2.15, 13.5], [0, 2, 0], 52), wp([0.1, 2.15, 9], [0, 1.8, -2], 60), wp([0, 2.15, 5.6], [0, 1.4, -4], 64)],
    shot: wp([0.3, 2.5, 4.2], [-0.4, 0.9, -5], 66),
    length: 2,
    eyebrow: 'The courtyard',
    title: 'At the heart of the residence,',
    text: 'a space shaped by light and nature.',
  },
  {
    id: 'courtyard-above',
    chapter: 3,
    via: [wp([0.6, 8, 3.2], [0, 0.5, -1], 55)],
    shot: out([9, 24, 19], [0, 0.5, 0], 40),
    length: 1.3,
    eyebrow: 'The courtyard',
    title: 'A house that turns inward.',
    text: 'Bedrooms to the west, living spaces to the north and east, all gathered around water and planting.',
  },
  {
    id: 'master',
    chapter: 4,
    via: [
      wp([0, 14, 6], [-2, 0, 0], 52),
      wp([-1.5, 5, 0.8], [-6, 1.5, -0.1], 58),
      wp([-3.6, 2.15, -0.1], [-7, 1.8, -0.2]),
      // Through the courtyard glazing gap (centre z -0.1), then turn north into the gallery
      wp([-5.4, 2.1, -0.1], [-7, 1.8, -1.6]),
      wp([-6.9, 2.1, -1.4], [-7, 1.8, -6]),
      wp([-6.9, 2.1, -4.2], [-7.5, 1.8, -8]),
      // Turn west early, so the 1 m bedroom door is met square-on
      wp([-6.7, 2.1, -6.4], [-10, 1.7, -7.5]),
      wp([-7, 2.1, -7.5], [-12, 1.5, -7.5]),
      wp([-8.2, 2.15, -7.5], [-12.3, 1.3, -8.6]),
    ],
    shot: wp([-9.2, 2.3, -7.4], [-12.4, 0.9, -9.4], 68),
    length: 2.4,
    eyebrow: 'Interiors · Master suite',
    title: 'A quiet west wing.',
    text: 'The master bedroom sits apart, with its own dressing and bathing room beyond.',
  },
  {
    id: 'living',
    chapter: 4,
    // Out of the bedroom door, then square on to the centre of the living-room opening (z -6.5)
    via: [wp([-8.5, 2.2, -7.5], [-6.6, 1.7, -7.4]), wp([-7.5, 2.1, -7.5], [-5, 1.6, -7]), wp([-6.7, 2.1, -6.9], [-3.5, 1.6, -6.5]), wp([-5.4, 2.1, -6.5], [-1.5, 1.5, -7.2]), wp([-3.2, 2.2, -6.2], [-1.2, 1.3, -9.5])],
    shot: wp([-1.2, 2.3, -5.6], [-1.2, 1.2, -11], 68),
    length: 1.8,
    eyebrow: 'Interiors · Grand living',
    title: 'Room to gather.',
    text: 'Seventy square metres open to the courtyard on one side and the terrace on the other.',
  },
  {
    id: 'dining',
    chapter: 4,
    via: [wp([1.5, 2.3, -6], [5, 1.3, -9])],
    shot: wp([3.3, 2.35, -5.8], [7.2, 1, -9.2], 66),
    length: 1,
    eyebrow: 'Interiors · Dining',
    title: 'A table for eight.',
    text: 'Set between the living room and kitchen, within sight of the pool.',
  },
  {
    id: 'kitchen',
    chapter: 4,
    via: [wp([5.5, 2.35, -6], [10, 1.3, -8.5])],
    shot: wp([8.4, 2.4, -6.1], [12.2, 1.1, -9.2], 68),
    length: 0.9,
    eyebrow: 'Interiors · Kitchen',
    title: 'Working quietly.',
    text: 'A stone island, a full wall of storage and the pantry just behind.',
  },
  {
    id: 'final',
    chapter: 5,
    via: [
      wp([8.2, 2.3, -5.8], [7.6, 1.6, 0]),
      wp([8, 2.2, -4.2], [6, 1.6, 0.4]),
      wp([7.2, 2.15, 0], [2, 1.4, 0]),
      wp([5.6, 2.15, 0.3], [0, 1, 0]),
      wp([2.6, 2.6, 0.9], [-2, 0.8, -1], 60),
      wp([1.6, 11, 2.2], [0, 0.3, -1], 52),
      out([10, 28, 22], [0, 0, 0], 42),
    ],
    shot: out([20, 40, 36], [0, 0, 0], 38),
    length: 2.6,
    eyebrow: 'SOLENNE — The Urban Sanctuary',
    title: 'A residence designed around the art of living.',
    text: 'Explore the property at your own pace, or speak with us about it.',
  },
]

export const LAST = STOPS.length - 1
