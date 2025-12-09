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

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function modInverse(a, m) {
  let [old_r, r] = [a, m];
  let [old_s, s] = [1n, 0n];
  while (r !== 0n) {
    let q = old_r / r;
    [old_r, r] = [r, old_r - q * r];
    [old_s, s] = [s, old_s - q * s];
  }
  return old_s < 0n ? old_s + m : old_s;
}

function isPrime(n) {
  if (n < 2n) return false;
  for (let i = 2n; i * i <= n; i++) if (n % i === 0n) return false;
  return true;
}

function generatePrime(min=100n, max=300n) {
  while (true) {
    const p = BigInt(Math.floor(Math.random() * Number(max - min + 1n))) + min;
    if (isPrime(p)) return p;
  }
}

class RSA {
  constructor() {
    this.p = generatePrime();
    this.q = generatePrime();
    this.n = this.p * this.q;
    this.phi = (this.p - 1n) * (this.q - 1n);
    this.e = 65537n;
    if (gcd(Number(this.e), Number(this.phi)) !== 1) {
      this.e = 3n;
      while (gcd(Number(this.e), Number(this.phi)) !== 1) this.e += 2n;
    }
    this.d = modInverse(this.e, this.phi);
  }

  encrypt(text) {
    const data = Buffer.from(text, "utf8");
    const blockSize = Math.floor((this.n.toString(2).length - 1)/8);
    let result = [];
    for (let i = 0; i < data.length; i += blockSize) {
      const block = data.slice(i, i + blockSize);
      const m = BigInt("0x" + block.toString("hex"));
      const c = modPow(m, this.e, this.n);
      const hex = c.toString(16);
      const buf = Buffer.from(hex.length % 2 ? "0"+hex : hex, "hex");
      result.push(buf);
    }
    return Buffer.concat(result).toString("base64");
  }

  decrypt(b64cipher) {
    const ciphertext = Buffer.from(b64cipher, "base64");
    const blockLen = Math.floor((this.n.toString(2).length + 7) / 8);
    let result = [];
    for (let i = 0; i < ciphertext.length; i += blockLen) {
      const block = ciphertext.slice(i, i + blockLen);
      const c = BigInt("0x" + block.toString("hex"));
      const m = modPow(c, this.d, this.n);
      const hex = m.toString(16);
      const buf = Buffer.from(hex.length % 2 ? "0"+hex : hex, "hex");
      result.push(buf);
    }
    return Buffer.concat(result).toString("utf8");
  }
}

const M = "Cryptography is fun and educational! Learning RSA encryption and decryption with Python helps understand public key cryptosystems.";
const rsa = new RSA();
const cipher = rsa.encrypt(M);
console.log(cipher);
console.log(rsa.decrypt(cipher));
