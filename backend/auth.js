"use strict";

const crypto = require("node:crypto");
const { db } = require("./db");

const SESSION_TTL_DAYS = 30;
const COOKIE_NAME = "bn_session";

/* ----------------------------- passwords ----------------------------- */

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function verifyPassword(password, stored) {
  if (!stored || typeof stored !== "string") return false;
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, expected] = parts;
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  const a = Buffer.from(derived, "hex");
  const b = Buffer.from(expected, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/* ----------------------------- sessions ------------------------------ */

function createSession(userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date(
    Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000
  )
    .toISOString()
    .replace("T", " ")
    .slice(0, 19);
  db.prepare(
    "INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)"
  ).run(token, userId, expires);
  return token;
}

function destroySession(token) {
  if (!token) return;
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
}

/* Presence tracking: every authenticated request bumps last_seen_at so the
 * booking page can tell which professionals are currently using BeautyNest. */
function touchUser(userId) {
  if (!userId) return;
  db.prepare("UPDATE users SET last_seen_at = datetime('now') WHERE id = ?").run(
    userId
  );
}

function markUserOffline(userId) {
  if (!userId) return;
  db.prepare("UPDATE users SET last_seen_at = NULL WHERE id = ?").run(userId);
}

function getSessionUser(token) {
  if (!token) return null;
  const session = db
    .prepare("SELECT * FROM sessions WHERE token = ?")
    .get(token);
  if (!session) return null;
  if (new Date(session.expires_at.replace(" ", "T") + "Z") < new Date()) {
    destroySession(token);
    return null;
  }
  const user = db
    .prepare("SELECT * FROM users WHERE id = ?")
    .get(session.user_id);
  if (!user) return null;

  // Presence writes at most once a minute per user, which is plenty for the
  // 5-minute online window and keeps normal requests read-only.
  const lastSeen = user.last_seen_at
    ? new Date(user.last_seen_at.replace(" ", "T") + "Z").getTime()
    : 0;
  if (Date.now() - lastSeen > 60 * 1000) touchUser(user.id);

  return user;
}

function publicUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    approvalStatus: user.approval_status || "approved",
    gender: user.gender,
    points: user.points,
    address: user.address,
    city: user.city,
    pincode: user.pincode
  };
}

module.exports = {
  COOKIE_NAME,
  SESSION_TTL_DAYS,
  hashPassword,
  verifyPassword,
  createSession,
  destroySession,
  touchUser,
  markUserOffline,
  getSessionUser,
  publicUser
};
