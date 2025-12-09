const alphabet = "абвгґдеєжзийїйклмнопрстуфхцчшщьюя";

function vigenereEncrypt(text, key) {
  text = text.toLowerCase();
  key = key.toLowerCase();
  let res = "";

  for (let i = 0, j = 0; i < text.length; i++) {
    const c = text[i];
    const idx = alphabet.indexOf(c);

    if (idx === -1) { 
      res += c; 
      continue; 
    }

    const k = alphabet.indexOf(key[j % key.length]);
    const newIndex = (idx + k) % alphabet.length;

    res += alphabet[newIndex];
    j++;
  }
  return res;
}

function vigenereDecrypt(text, key) {
  text = text.toLowerCase();
  key = key.toLowerCase();
  let res = "";

  for (let i = 0, j = 0; i < text.length; i++) {
    const c = text[i];
    const idx = alphabet.indexOf(c);

    if (idx === -1) {
      res += c;
      continue;
    }

    const k = alphabet.indexOf(key[j % key.length]);
    const newIndex = (idx - k + alphabet.length) % alphabet.length;

    res += alphabet[newIndex];
    j++;
  }
  return res;
}

const plaintext = "криптографічнімeтодизахистуінформації";
const key = "Витвицький";

const encrypted = vigenereEncrypt(plaintext, key);
const decrypted = vigenereDecrypt(encrypted, key);

console.log("Зашифрований:", encrypted);
console.log("Розшифрований:", decrypted);
