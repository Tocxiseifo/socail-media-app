import { io } from "socket.io-client";

// Connect through this app's own origin so the Socket.IO handshake carries the
// first-party auth cookie (next.config.ts rewrites /socket.io to the backend).
const SOCKET_URL =
  typeof window !== "undefined" ? window.location.origin : undefined;

export const socket = io(SOCKET_URL, {
  autoConnect: false,
  withCredentials: true,
  // Same-origin rewrites proxy HTTP polling but not WebSocket upgrades, so
  // stay on polling to avoid failed upgrade handshakes.
  transports: ["polling"],
});
