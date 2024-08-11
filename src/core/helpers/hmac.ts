import CryptoJS from "crypto-js";

export const generateHmacSignature = (
  secret: string,
  payload: any,
  timestamp: any
): any => {
  const message = timestamp + payload;
  return CryptoJS.HmacSHA256(message, secret).toString(CryptoJS.enc.Hex);
};
