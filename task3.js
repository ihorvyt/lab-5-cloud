function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

function generatePrime(min, max) {
  let p;
  do {
    p = Math.floor(Math.random() * (max - min + 1)) + min;
  } while (!isPrime(p));
  return p;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function modInverse(e, phi) {
  let [old_r, r] = [e, phi];
  let [old_s, s] = [1, 0];
  while (r !== 0) {
    const q = Math.floor(old_r / r);
    [old_r, r] = [r, old_r - q * r];
    [old_s, s] = [s, old_s - q * s];
  }
  if (old_s < 0) old_s += phi;
  return old_s;
}

function modPow(base, exp, mod) {
  let result = 1n;
  let b = BigInt(base);
  let e = BigInt(exp);
  let m = BigInt(mod);
  while (e > 0) {
    if (e % 2n === 1n) result = (result * b) % m;
    b = (b * b) % m;
    e /= 2n;
  }
  return result;
}

const p = generatePrime(100, 200);
const q = generatePrime(100, 200);

const n = p * q;
const phi = (p - 1) * (q - 1);

let e = 3;
while (gcd(e, phi) !== 1) e += 2;

const d = modInverse(e, phi);

const M = 100;

const C = modPow(M, e, n);
const decrypted = modPow(C, d, n);

console.log("p =", p);
console.log("q =", q);
console.log("e =", e);
console.log("d =", d);
console.log("n =", n);
console.log("C =", C.toString());
console.log("M_decrypted =", decrypted.toString());
