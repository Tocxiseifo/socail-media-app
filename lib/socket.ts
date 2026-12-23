import { io } from "socket.io-client";

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://localhost:3300";

export const socket = io(SOCKET_URL, {
  autoConnect: false,
  withCredentials: true,
});
