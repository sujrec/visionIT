import Echo from "laravel-echo";

import Pusher from "pusher-js";
import { CookieComponent } from "@/assets/ts/components";
import { generateHmacSignature } from "@/core/helpers/hmac";

(window as any).Pusher = Pusher;

const cookie = CookieComponent.get("XSRF-TOKEN");
const tokenKey = CookieComponent.get("XSRF-TOKEN") || "";
const timestamp = Math.floor(Date.now() / 1000).toString();
const payload = JSON.stringify(window.localStorage.id_token);
const signature = generateHmacSignature(tokenKey, payload, timestamp);

const generateRandomString = (length: number = 16) => {
  return Math.random()
    .toString(36)
    .substring(2, 2 + length);
};
const echo = new Echo({
  broadcaster: "reverb",
  host: import.meta.env.VITE_APP_API_URL,
  authEndpoint: `${import.meta.env.VITE_APP_API_URL}/broadcasting/auth`,
  key: import.meta.env.VITE_REVERB_APP_KEY,
  wsHost: import.meta.env.VITE_REVERB_HOST,
  wsPort: import.meta.env.VITE_REVERB_WSPORT ?? 80,
  wssPort: import.meta.env.VITE_REVERB_WSSPORT ?? 443,
  forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? "https") === "https",
  enabledTransports: ["ws", "wss"],
  encrypted: (import.meta.env.VITE_REVERB_SCHEME ?? "https") === "https",
  csrfToken: cookie,
  auth: {
    headers: {
      Accept: "application/json",
      "X-Authorization": window.localStorage.getItem("id_token"),
      "X-Timestamp": timestamp,
      "X-Signature": signature,
      "X-TRANSACTION-ID": generateRandomString(),
    },
  },
});
console.log(echo);
export default echo;
