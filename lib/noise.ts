// Seeded 2D Perlin noise and a fractal sum, shared by the generative backgrounds.

function makePerm(seed: number) {
  const p = Array.from({ length: 256 }, (_, i) => i)
  let s = seed
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647
    const j = s % (i + 1)
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  return [...p, ...p]
}

const perm = makePerm(1847)
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)

function grad(h: number, x: number, y: number) {
  const g = h & 7
  const u = g < 4 ? x : y
  const v = g < 4 ? y : x
  return (g & 1 ? -u : u) + (g & 2 ? -2 * v : 2 * v)
}

/** Perlin noise in roughly [0, 1]. */
export function noise(x: number, y: number) {
  const X = Math.floor(x) & 255
  const Y = Math.floor(y) & 255
  const xf = x - Math.floor(x)
  const yf = y - Math.floor(y)
  const u = fade(xf)
  const v = fade(yf)
  const aa = perm[perm[X] + Y]
  const ab = perm[perm[X] + Y + 1]
  const ba = perm[perm[X + 1] + Y]
  const bb = perm[perm[X + 1] + Y + 1]
  const x1 = grad(aa, xf, yf) + u * (grad(ba, xf - 1, yf) - grad(aa, xf, yf))
  const x2 = grad(ab, xf, yf - 1) + u * (grad(bb, xf - 1, yf - 1) - grad(ab, xf, yf - 1))
  return (x1 + v * (x2 - x1)) / 4 + 0.5
}

/** Three octaves of noise, roughly [0, 1]. */
export function fbm(x: number, y: number) {
  return noise(x, y) * 0.62 + noise(x * 2.1 + 5.3, y * 2.1 + 1.7) * 0.27 + noise(x * 4.3 + 9.1, y * 4.3 + 3.3) * 0.11
}

/** Deterministic hash of a grid cell to [0, 1). */
export function hash2(i: number, j: number) {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
  return s - Math.floor(s)
}
