export function modPow(base, exp, mod) {
  base = BigInt(base);
  exp = BigInt(exp);
  mod = BigInt(mod);

  if (mod === 1n) return 0n;
  let result = 1n;
  base = base % mod;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % mod;
    exp >>= 1n;
    base = (base * base) % mod;
  }
  return result;
}

// Texto -> Números concatenados
export function encryptTextToNumbers(plainText, E, N) {
  E = BigInt(E);
  N = BigInt(N);

  const blockSize = N.toString().length;
  let out = '';

  for (let i = 0; i < plainText.length; i++) {
    const code = BigInt(plainText.charCodeAt(i));
    const c = modPow(code, E, N);
    let numStr = c.toString();
    // preencher com zeros à esquerda até blockSize
    numStr = numStr.padStart(blockSize, '0');
    out += numStr;
  }
  return out; // string concatenada
}

// Números concatenados -> Texto
export function decryptNumbersToText(cipherText, D, N) {
  D = BigInt(D);
  N = BigInt(N);

  const blockSize = N.toString().length;
  let result = '';

  for (let i = 0; i < cipherText.length; i += blockSize) {
    const block = cipherText.slice(i, i + blockSize);
    if (!block) continue;
    const c = BigInt(block);
    const m = modPow(c, D, N);
    result += String.fromCharCode(Number(m));
  }
  return result;
}

// Algoritmo extendido de Euclides
function egcd(a, b) {
  if (b === 0n) return [a, 1n, 0n];
  const [g, x1, y1] = egcd(b, a % b);
  return [g, y1, x1 - (a / b) * y1];
}

export function modInverse(a, m) {
  a = BigInt(a);
  m = BigInt(m);
  const [g, x] = egcd(a, m);
  if (g !== 1n) return null;
  return (x % m + m) % m;
}

export function gcd(a, b) {
  a = BigInt(a);
  b = BigInt(b);
  while (b !== 0n) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}
