import { STOPS } from '../story/journey'

/** Index of a camera stop by id, so content never depends on stop order. */
export const stopIndex = (id: string) => Math.max(0, STOPS.findIndex((s) => s.id === id))

export interface RoomInfo {
  text: string
  /** Camera stop that shows this room, or the closest view of it */
  stop: string
  /** True when the stop is only the nearest view, not the room itself */
  nearest?: boolean
}

/** Qualitative notes drawn from the modelled plan. No dimensions beyond the plan data. */
export const ROOM_INFO: Record<string, RoomInfo> = {
  'Master Bedroom': { text: 'The principal bedroom at the quiet north-west corner, reached from the long gallery and glazed to the garden.', stop: 'master' },
  'Master Bath & Dressing': { text: 'Bathing and dressing rooms between the master bedroom and the second bedroom.', stop: 'master', nearest: true },
  'Bedroom 2': { text: 'A west-facing bedroom opening onto the bedroom gallery, with glazing to the garden.', stop: 'master', nearest: true },
  'Bath 3': { text: 'A bathroom serving the west wing, set between the second and third bedrooms.', stop: 'master', nearest: true },
  'Bath 2': { text: 'A second west-wing bathroom, beside Bath 3.', stop: 'master', nearest: true },
  'Bedroom 3': { text: 'A bedroom on the west wing with glazing to the garden side.', stop: 'master', nearest: true },
  'Bedroom 4': { text: 'The fourth bedroom, at the south end of the west wing.', stop: 'master', nearest: true },
  'Bedroom Gallery': { text: 'A long, quiet corridor that joins the bedrooms to the living wing and looks across the courtyard.', stop: 'master', nearest: true },
  'Grand Living': { text: 'The living room on the north wing, with a taller ceiling than the rest of the house, open to the courtyard on one side and the terrace on the other.', stop: 'living' },
  Dining: { text: 'Dining space between the living room and the kitchen, on the same line of glazing to the terrace.', stop: 'dining' },
  Kitchen: { text: 'The kitchen at the north-east corner, connected to the dining space and to the pantry behind it.', stop: 'kitchen' },
  'Family Lounge': { text: 'A relaxed second living space on the east wing, beside the courtyard.', stop: 'courtyard-eye', nearest: true },
  Pantry: { text: 'Storage and preparation space behind the kitchen.', stop: 'kitchen', nearest: true },
  Laundry: { text: 'A service room on the east wing.', stop: 'final', nearest: true },
  'Mud Room': { text: 'A practical threshold between the parking court and the family wing.', stop: 'final', nearest: true },
  'Service Area': { text: 'Service and storage space at the south-east, next to the parking.', stop: 'final', nearest: true },
  'Gallery Link': { text: 'The link between the entrance and the bedroom gallery.', stop: 'approach', nearest: true },
  'Powder Room': { text: 'A guest powder room beside the entrance.', stop: 'approach', nearest: true },
  'Entrance Foyer': { text: 'The arrival space behind the front door, with a straight view through to the courtyard.', stop: 'approach' },
  'Lounge Link': { text: 'The link between the entrance and the family lounge.', stop: 'approach', nearest: true },
  'Cloak & Store': { text: 'Coats and storage beside the entrance.', stop: 'approach', nearest: true },
}

export const ZONE_LABEL = {
  private: 'Private wing',
  living: 'Living wing',
  service: 'Service',
  circulation: 'Circulation',
} as const

export interface Space {
  title: string
  label: string
  text: string
  image: string
  alt: string
  stop: string
}

export const SPACES: Space[] = [
  { title: 'Living', label: 'Living wing', text: 'A long, calm room on the north wing, with glass on both sides: the courtyard on one, the terrace on the other.', image: '/images/living.webp', alt: 'The living room of the SOLENNE residence, rendered from the 3D model', stop: 'living' },
  { title: 'Dining', label: 'Living wing', text: 'A table placed on the line of glazing, between the living room and the kitchen, so meals face the garden.', image: '/images/dining.webp', alt: 'The dining space, rendered from the 3D model', stop: 'dining' },
  { title: 'Kitchen', label: 'Living wing', text: 'A working kitchen with a pantry behind it, close to the dining space and the east terrace.', image: '/images/kitchen.webp', alt: 'The kitchen, rendered from the 3D model', stop: 'kitchen' },
  { title: 'Master suite', label: 'Private wing', text: 'A bedroom, bathing and dressing rooms at the quiet end of the house, reached along the gallery.', image: '/images/master.webp', alt: 'The master bedroom, rendered from the 3D model', stop: 'master' },
  { title: 'Courtyard', label: 'Heart of the plan', text: 'An open garden in the middle of the plan, with a pool, so every wing has daylight and a view inward.', image: '/images/courtyard.webp', alt: 'The central courtyard with pool, rendered from the 3D model', stop: 'courtyard-eye' },
  { title: 'Outdoor living', label: 'North terrace', text: 'A paved terrace along the north side, stepping out from the living and dining rooms.', image: '/images/terrace.webp', alt: 'The north terrace, rendered from the 3D model', stop: 'final' },
]

export interface Material {
  title: string
  text: string
  image: string
  alt: string
}

export const MATERIALS: Material[] = [
  { title: 'Travertine', text: 'Warm, pale stone on the street front and the western wall, where it takes the evening light.', image: '/images/travertine.webp', alt: 'Travertine walls in the 3D model' },
  { title: 'Concrete', text: 'Grey concrete for the heavier planes: the solid end walls and the closed stretches of the east and south elevations.', image: '/images/concrete.webp', alt: 'Concrete surfaces in the 3D model' },
  { title: 'Oak', text: 'Oak slatted screens and timber details, so the house reads warmer close up.', image: '/images/oak.webp', alt: 'Oak screens in the 3D model' },
  { title: 'Bronze', text: 'Bronze-toned frames and fixtures, thin enough to let the glass carry the elevation.', image: '/images/bronze.webp', alt: 'Bronze-framed glazing behind an oak screen in the 3D model' },
  { title: 'Glass', text: 'Full-height glazing around the courtyard and along the terrace, framed in fine mullions.', image: '/images/courtyard.webp', alt: 'Glazing around the courtyard in the 3D model' },
]
