export function notFound(req, res) {
  res.status(404).json({ status: "error", message: "Route not found", data: [] });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.statusCode || 500;
  res.status(status).json({
    status: "error",
    message: status === 500 ? "An unexpected server error occurred." : error.message,
    data: []
  });
}
