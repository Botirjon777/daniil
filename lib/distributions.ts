// Pure-JS probability helpers used by the interactive charts/simulators.

export function logFactorial(n: number): number {
  let s = 0
  for (let i = 2; i <= n; i++) s += Math.log(i)
  return s
}

export function factorial(n: number): number {
  let s = 1
  for (let i = 2; i <= n; i++) s *= i
  return s
}

export function logChoose(n: number, k: number): number {
  if (k < 0 || k > n) return -Infinity
  return logFactorial(n) - logFactorial(k) - logFactorial(n - k)
}

export function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  return Math.round(Math.exp(logChoose(n, k)))
}

export function binomialPMF(k: number, n: number, p: number): number {
  if (k < 0 || k > n) return 0
  return Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p))
}

export function geometricPMF(k: number, p: number): number {
  if (k < 1) return 0
  return Math.pow(1 - p, k - 1) * p
}

export function poissonPMF(k: number, lambda: number): number {
  if (k < 0) return 0
  return Math.exp(-lambda + k * Math.log(lambda) - logFactorial(k))
}

export function hypergeometricPMF(k: number, N: number, K: number, n: number): number {
  return Math.exp(logChoose(K, k) + logChoose(N - K, n - k) - logChoose(N, n))
}

export function negBinomialPMF(k: number, r: number, p: number): number {
  // P(X=k) = C(k-1, r-1) p^r (1-p)^(k-r), k = r, r+1, ...
  if (k < r) return 0
  return Math.exp(logChoose(k - 1, r - 1) + r * Math.log(p) + (k - r) * Math.log(1 - p))
}

export function normalPDF(x: number, mu: number, sigma: number): number {
  return (
    (1 / (sigma * Math.sqrt(2 * Math.PI))) *
    Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma))
  )
}

// Lanczos approximation of the gamma function.
export function gammaFn(z: number): number {
  const g = 7
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ]
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z))
  }
  z -= 1
  let x = c[0]
  for (let i = 1; i < g + 2; i++) x += c[i] / (z + i)
  const t = z + g + 0.5
  return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x
}

export function gammaPDF(x: number, k: number, theta: number): number {
  if (x < 0) return 0
  return (
    (Math.pow(x, k - 1) * Math.exp(-x / theta)) /
    (Math.pow(theta, k) * gammaFn(k))
  )
}

export function betaPDF(x: number, a: number, b: number): number {
  if (x <= 0 || x >= 1) return 0
  const B = (gammaFn(a) * gammaFn(b)) / gammaFn(a + b)
  return (Math.pow(x, a - 1) * Math.pow(1 - x, b - 1)) / B
}
