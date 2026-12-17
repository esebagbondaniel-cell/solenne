export type ViewName = 'exterior' | 'top' | 'courtyard'

export const VIEWS: Record<ViewName, { label: string; position: [number, number, number]; target: [number, number, number] }> = {
  exterior: { label: 'Exterior', position: [31, 25, 39], target: [0, 0, 0] },
  // The tiny z offset keeps north at the top of the screen
  top: { label: 'Top-down', position: [0, 60, 0.01], target: [0, 0, 0] },
  courtyard: { label: 'Courtyard', position: [4, 26, 12], target: [0, 0.5, 0] },
}
