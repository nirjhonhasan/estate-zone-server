import { createRemoteJWKSet, jwtVerify } from "jose";

// The website (Next.js + Better Auth) signs the JWTs.
// Its public keys live at /api/auth/jwks, so we can check a token without any shared secret.
const AUTH_URL = process.env.AUTH_URL || "http://localhost:3000";
const JWKS = createRemoteJWKSet(new URL("/api/auth/jwks", AUTH_URL));

// Lets the request through only with a valid "Authorization: Bearer <token>" header.
// The token's data (id, name, email, role) is saved on req.user.
export async function verifyToken(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ message: "Please sign in first." });
  }

  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: AUTH_URL, // made by our website
      audience: AUTH_URL, // made for our apps
    });
    req.user = payload;
    next();
  } catch {
    // Wrong signature, expired, or made by someone else
    return res.status(401).json({ message: "Your session has expired. Please sign in again." });
  }
}
