export function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    // Register feature-specific rooms and events here.
    socket.on("disconnect", () => {});
  });
}
