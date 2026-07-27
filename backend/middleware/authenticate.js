const jwt = require("jsonwebtoken");
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

  // Expecting "Bearer <token>" — reject anything else outright
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id: <userId> }, available in every route after this
    next();
  } catch (err) {
    // Covers both expired tokens and tampered/invalid signatures
    return res.status(401).json({ message: "Invalid or expired token" });
  }

}

module.exports = { authenticate };