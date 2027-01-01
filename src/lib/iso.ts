/** Isometric projection shared by the hero scene. x goes down-right, y down-left, z up. */
export const COS = 0.866
export const SIN = 0.5

export const project = (x: number, y: number, z = 0): [number, number] => [
  (x - y) * COS,
  (x + y) * SIN - z,
]

export const points = (...corners: [number, number, number][]) =>
  corners.map((c) => project(...c).join(',')).join(' ')

/** Maps flat drawing coordinates onto a horizontal face. */
export const TOP_FACE = `matrix(${COS} ${SIN} ${-COS} ${SIN} 0 0)`

/** Maps flat drawing coordinates onto an upright face that looks down-left. */
export const uprightFace = (x: number, y: number, z: number) =>
  `matrix(${COS} ${SIN} 0 1 ${project(x, y, z).join(' ')})`
