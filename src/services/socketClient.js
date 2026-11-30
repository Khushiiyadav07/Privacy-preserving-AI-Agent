import { io } from 'socket.io-client'

const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:8000'

let socketInstance = null

/**
 * Returns a lazy-initialized Socket.IO client configured for future real-time
 * browser-agent telemetry. Auto-connect is disabled until backend integration.
 */
export function getSocketClient() {
  if (!socketInstance) {
    socketInstance = io(SOCKET_URL, {
      autoConnect: false,
      transports: ['websocket', 'polling'],
    })
  }
  return socketInstance
}
