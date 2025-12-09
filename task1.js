const ciphertext = "vppanlwxlyopyncjae";

function caesarDecrypt(text, shift) {
  const a = "a".charCodeAt(0);
  return text
    .split("")
    .map(ch => {
      const code = ch.charCodeAt(0) - a;
      const dec = (code - shift + 26) % 26;
      return String.fromCharCode(dec + a);
    })
    .join("");
}

for (let k = 0; k < 26; k++) {
  console.log(`key ${k}: ${caesarDecrypt(ciphertext, k)}`);
}
