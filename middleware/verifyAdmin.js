// Use after verifyToken: lets only admins through.
export function verifyAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Only admins can do this." });
  }
  next();
}
