"use client";
import { io, type Socket } from "socket.io-client";
import { env } from "@/config/env";
let socket: Socket | undefined;
export const SOCKET_EVENTS = [
  "new_schedule",
  "change_class",
  "assign_exercise",
  "join_class",
  "add_to_class",
  "change_class_schedule",
  "update_class",
] as const;
export function getSocket(): Socket {
  return (socket ??= io(env.SOCKET_URL, {
    autoConnect: false,
    transports: ["websocket"],
    auth: {},
  }));
}
