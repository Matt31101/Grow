/**
 * Geometría de la planta (precomputada, determinística): raíces, tallo,
 * hojas abanico, cogollo con pistils y tricomas. Todo paths de un SVG
 * que PlantScene revela por etapas con el scroll.
 */

const round = (n) => Math.round(n * 10) / 10

/** Dedo de hoja: lente puntiaguda desde (0,0) hacia arriba, rotada. */
function fingerPath(angleDeg, length, width) {
  const a = (angleDeg * Math.PI) / 180
  const tipX = round(Math.sin(a) * -length)
  const tipY = round(Math.cos(a) * -length)
  const ctrlX = round(Math.cos(a) * width)
  const ctrlY = round(Math.sin(a) * width)
  return `M 0 0 Q ${ctrlX} ${ctrlY - length * 0.45} ${tipX} ${tipY} Q ${-ctrlX} ${-ctrlY - length * 0.45} 0 0 Z`
}

/** Hoja abanico de cannabis: 5 dedos con largo escalonado + pecíolo. */
export function leafGroup(x, y, scale, rotDeg) {
  const fingers = [
    { angle: -72, len: 78 },
    { angle: -38, len: 108 },
    { angle: 0, len: 128 },
    { angle: 38, len: 108 },
    { angle: 72, len: 78 },
  ]
  const paths = fingers.map(
    (f) => `M 0 0 ${fingerPath(f.angle, f.len, 13)}`,
  )
  return {
    x,
    y,
    scale,
    rotDeg,
    fingers: paths,
  }
}

/** Hojas del abanico en sus nodos del tallo. */
export const leaves = [
  leafGroup(196, 352, 1.05, -24), // nodo bajo, cayendo a la izquierda
  leafGroup(200, 292, 1.25, 14), // nodo medio
  leafGroup(193, 216, 1.45, -6), // hoja grande superior
]

/** Raíces: onduladas desde la semilla. */
export const roots = [
  "M 200 470 C 186 500 170 512 150 538",
  "M 200 470 C 204 506 196 522 210 544",
  "M 200 470 C 216 496 236 508 252 532",
  "M 200 470 C 194 516 186 530 178 548",
]

/** Tallo con curva suave + ramas laterales. */
export const stem = "M 200 468 C 197 420 202 380 198 330 C 194 280 199 240 196 186"
export const branches = [
  "M 199 396 C 172 384 152 372 138 356",
  "M 198 340 C 226 330 244 316 258 300",
]

/** Cogollo: racimo de cálices (lágrimas) sobre el ápice. */
export const calyxes = (() => {
  const out = []
  // columnas del racimo alrededor del ápice (196, 60–180)
  const spots = [
    [196, 168, 12, 8], [182, 154, 11, -14], [210, 152, 11, 16],
    [194, 138, 12, 4], [176, 128, 10, -18], [212, 124, 10, 20],
    [196, 112, 12, 0], [180, 100, 9, -12], [212, 98, 9, 14],
    [196, 86, 11, 6], [188, 74, 9, -10], [204, 72, 9, 10],
    [196, 60, 10, 2],
  ]
  spots.forEach(([cx, cy, rx, rot]) => {
    out.push({ cx, cy, rx, ry: round(rx * 1.45), rot })
  })
  return out
})()

/** Pistils naranjas asomando del racimo. */
export const pistils = [
  "M 196 170 C 188 158 184 150 178 144",
  "M 196 170 C 206 156 214 150 222 146",
  "M 195 140 C 186 128 180 122 172 116",
  "M 197 138 C 208 126 216 120 226 114",
  "M 196 108 C 188 96 182 90 176 84",
  "M 197 106 C 206 94 214 88 222 82",
  "M 196 74 C 190 66 186 60 182 56",
]

/** Hojitas azúcar dentro del cogollo. */
export const sugarLeaves = [
  { d: "M 190 130 C 172 118 160 112 148 108", angle: -18 },
  { d: "M 204 120 C 222 110 234 104 246 100", angle: 16 },
  { d: "M 196 78 C 186 64 180 56 174 48", angle: -8 },
]

/** Tricomas: puntitos de escarcha sobre el racimo (determinísticos). */
export const trichomes = (() => {
  const out = []
  const seed = 7
  let n = seed
  const rand = () => {
    n = (n * 9301 + 49297) % 233280
    return n / 233280
  }
  for (let i = 0; i < 42; i++) {
    const cx = round(178 + rand() * 38)
    const cy = round(58 + rand() * 118)
    const r = round(0.9 + rand() * 1.6)
    out.push({ cx, cy, r, amber: i % 3 === 0 })
  }
  return out
})()
