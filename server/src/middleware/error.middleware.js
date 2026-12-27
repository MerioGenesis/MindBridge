export function notFound(_req, res) {
  res.status(404).json({ success: false, message: "Route not found." });
}
export function errorHandler(error, _req, res, _next) {
  const status = error.statusCode || 500;
  if (process.env.NODE_ENV !== "test") console.error(error);
  res.status(status).json({ success: false, message: status === 500 ? "An unexpected server error occurred." : error.message });
}
