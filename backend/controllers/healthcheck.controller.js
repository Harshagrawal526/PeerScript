export const healthcheck = (req, res) => {
  res.json({
    message: "PeerScript Backend is running!",
    version: "4.0.0",
    status: "healthy",
  });
};
