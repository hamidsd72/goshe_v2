import {
  normalizeDigits
} from "./authOtp.js";
function normalizeIranIban(value) {
  const iban = normalizeDigits(value).replace(/[\s\u200e\u200f\u061c]+/g, '').toUpperCase();
  return /^[0-9]/.test(iban) ? 'IR' + iban : iban;
}
function isValidIranIban(value) {
  const iban = normalizeIranIban(value);
  if (!/^IR[0-9]{24}$/.test(iban)) return false;
  const rearranged = iban.slice(4) + '1827' + iban.slice(2, 4);
  let remainder = 0;
  for (const digit of rearranged) {
    remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}
export default {
  normalizeIranIban,
  isValidIranIban
};
export {normalizeIranIban,isValidIranIban};
