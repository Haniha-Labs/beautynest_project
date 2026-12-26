"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

const DATA_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "beautynest.db");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new DatabaseSync(DB_FILE);

db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA foreign_keys = ON;");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  phone         TEXT,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'customer',
  approval_status TEXT NOT NULL DEFAULT 'approved',
  gender        TEXT,
  points        INTEGER NOT NULL DEFAULT 0,
  address       TEXT,
  city          TEXT,
  pincode       TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token      TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS services (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL,
  price       INTEGER NOT NULL,
  description TEXT,
  image       TEXT
);

CREATE TABLE IF NOT EXISTS providers (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  name      TEXT NOT NULL,
  specialty TEXT
);

CREATE TABLE IF NOT EXISTS provider_services (
  provider_id  INTEGER NOT NULL,
  service_name TEXT NOT NULL,
  PRIMARY KEY (provider_id, service_name),
  FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS accessories (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL,
  price       INTEGER NOT NULL,
  description TEXT,
  image       TEXT,
  stock       INTEGER NOT NULL DEFAULT 10
);

CREATE TABLE IF NOT EXISTS cart_items (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL,
  accessory_id INTEGER,
  name         TEXT NOT NULL,
  price        INTEGER NOT NULL,
  quantity     INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wishlist_items (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL,
  accessory_id INTEGER,
  name         TEXT NOT NULL,
  price        INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookings (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  code         TEXT NOT NULL UNIQUE,
  user_id      INTEGER,
  name         TEXT NOT NULL,
  phone        TEXT,
  service      TEXT NOT NULL,
  professional TEXT,
  date         TEXT,
  time         TEXT,
  payment      TEXT,
  address      TEXT,
  request      TEXT,
  price        INTEGER NOT NULL DEFAULT 0,
  status       TEXT NOT NULL DEFAULT 'Pending',
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS orders (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  code       TEXT NOT NULL UNIQUE,
  user_id    INTEGER,
  name       TEXT NOT NULL,
  phone      TEXT,
  address    TEXT,
  city       TEXT,
  pincode    TEXT,
  total      INTEGER NOT NULL DEFAULT 0,
  status     TEXT NOT NULL DEFAULT 'Placed',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS order_items (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id   INTEGER NOT NULL,
  name       TEXT NOT NULL,
  price      INTEGER NOT NULL,
  quantity   INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS reviews (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER,
  name       TEXT NOT NULL,
  service    TEXT,
  rating     INTEGER NOT NULL DEFAULT 5,
  review     TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  subject    TEXT,
  message    TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS notifications (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL,
  title      TEXT NOT NULL,
  message    TEXT NOT NULL,
  type       TEXT NOT NULL DEFAULT 'info',
  is_read    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS quotes (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id        INTEGER,
  service        TEXT NOT NULL,
  request        TEXT NOT NULL,
  budget         INTEGER NOT NULL,
  provider_quote INTEGER NOT NULL,
  status         TEXT NOT NULL DEFAULT 'Sent',
  created_at     TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS packages (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER,
  name       TEXT,
  items      TEXT NOT NULL,
  total      INTEGER NOT NULL DEFAULT 0,
  status     TEXT NOT NULL DEFAULT 'Created',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS passes (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER,
  pass_name  TEXT NOT NULL,
  price      INTEGER NOT NULL DEFAULT 0,
  status     TEXT NOT NULL DEFAULT 'Active',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS swaps (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER,
  order_code TEXT,
  file_name  TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'Requested',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS split_payments (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER,
  total      INTEGER NOT NULL,
  members    INTEGER NOT NULL,
  per_person REAL NOT NULL,
  status     TEXT NOT NULL DEFAULT 'Confirmed',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS designs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER,
  service     TEXT NOT NULL,
  description TEXT,
  date        TEXT,
  time        TEXT,
  image_name  TEXT,
  status      TEXT NOT NULL DEFAULT 'Submitted',
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS service_areas (
  pincode   TEXT PRIMARY KEY,
  area      TEXT,
  available INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS rewards (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT,
  cost        INTEGER NOT NULL,
  icon        TEXT,
  active      INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS reward_redemptions (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER,
  reward_id  TEXT,
  title      TEXT NOT NULL,
  cost       INTEGER NOT NULL,
  status     TEXT NOT NULL DEFAULT 'Redeemed',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS payments (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  transaction_id TEXT NOT NULL UNIQUE,
  user_id        INTEGER,
  order_code     TEXT,
  booking_code   TEXT,
  amount         INTEGER NOT NULL DEFAULT 0,
  method         TEXT NOT NULL,
  method_detail  TEXT,
  status         TEXT NOT NULL DEFAULT 'Success',
  mood           TEXT,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_provider_services_provider ON provider_services(provider_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_cart_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_user ON wishlist_items(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user ON reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_quotes_user ON quotes(user_id);
CREATE INDEX IF NOT EXISTS idx_packages_user ON packages(user_id);
CREATE INDEX IF NOT EXISTS idx_passes_user ON passes(user_id);
CREATE INDEX IF NOT EXISTS idx_swaps_user ON swaps(user_id);
CREATE INDEX IF NOT EXISTS idx_splits_user ON split_payments(user_id);
CREATE INDEX IF NOT EXISTS idx_designs_user ON designs(user_id);
CREATE INDEX IF NOT EXISTS idx_redemptions_user ON reward_redemptions(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_professional ON bookings(professional);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_user ON payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_order ON payments(order_code);
`;

function initDb() {
  db.exec(SCHEMA);
  runMigrations();
  seedIfEmpty();
}

/* Additive migrations for databases created by older versions. */
function runMigrations() {
  ensureColumn("providers", "user_id", "INTEGER");
  ensureColumn("providers", "experience_years", "INTEGER");
  ensureColumn("providers", "rating", "REAL");
  ensureColumn("providers", "bio", "TEXT");
  ensureColumn("providers", "image", "TEXT");
  ensureColumn("providers", "available", "INTEGER NOT NULL DEFAULT 1");
  ensureColumn("users", "gender", "TEXT");
  ensureColumn("users", "approval_status", "TEXT NOT NULL DEFAULT 'approved'");
  ensureColumn("users", "last_seen_at", "TEXT");
  ensureColumn("orders", "payment_status", "TEXT NOT NULL DEFAULT 'Pending'");
  ensureColumn("orders", "payment_method", "TEXT");
  ensureColumn("orders", "transaction_id", "TEXT");
}

function ensureColumn(table, column, definition) {
  const columns = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!columns.some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

/* ------------------------------------------------------------------ *
 * Seed data
 * ------------------------------------------------------------------ */

const NAIL_PRICES = [499, 499, 599, 599, 699, 699, 799, 799, 899];
const EARRING_PRICES = [300, 350, 400, 450, 500, 550, 350, 450, 400, 550];
const HAIR_PRICES = [200, 250, 300, 250, 350, 300, 400, 450];
const BANGLE_PRICES = [250, 300, 350, 400, 300, 450, 350, 500];

function seedServiceAreas() {
  const insertArea = db.prepare(
    "INSERT OR IGNORE INTO service_areas (pincode, area, available) VALUES (?, ?, ?)"
  );
  [
    ["560001", "MG Road", 1],
    ["560002", "Chickpet", 1],
    ["560003", "Malleshwaram", 1],
    ["560004", "Basavanagudi", 1],
    ["560005", "Frazer Town", 1],
    ["560034", "Koramangala", 1],
    ["560066", "Whitefield", 1],
    ["560068", "HSR Layout", 1],
    ["600001", "Chennai Central", 0],
    ["110001", "Connaught Place", 0]
  ].forEach((a) => insertArea.run(a[0], a[1], a[2]));
}

function seedUsers() {
  const count = db.prepare("SELECT COUNT(*) AS c FROM users").get().c;
  if (count > 0) return;
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync("admin123", salt, 64).toString("hex");
  db.prepare(
    "INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)"
  ).run(
    "BeautyNest Admin",
    "admin@beautynest.com",
    "9000000000",
    `scrypt$${salt}$${derived}`,
    "admin"
  );
  console.log("[BeautyNest] Seeded admin account: admin@beautynest.com / admin123");
}

const REWARD_SEED = [
  ["discount50", "₹50 off next booking", "Get ₹50 off on your next BeautyNest booking.", 100, "🎟️"],
  ["freeupgrade", "Free Nail Art upgrade", "Complimentary upgrade to a premium nail art design.", 150, "💅"],
  ["accessorygift", "Surprise accessory gift", "A surprise beauty accessory delivered with your order.", 200, "🎁"],
  ["royalglam", "Royal Glam makeover", "A full royal glam makeover session at home.", 400, "👑"]
];

function seedRewards() {
  const count = db.prepare("SELECT COUNT(*) AS c FROM rewards").get().c;
  if (count > 0) return;
  const insert = db.prepare(
    "INSERT INTO rewards (id, title, description, cost, icon, active) VALUES (?, ?, ?, ?, ?, 1)"
  );
  REWARD_SEED.forEach((r) => insert.run(r[0], r[1], r[2], r[3], r[4]));
}

const PROVIDER_SEED = [
  ["Ananya", "Nail Artist", 6, 4.9, "Certified nail artist specialising in gel and 3D nail art.", "images/nail1.jpg"],
  ["Meera", "Mehendi Artist", 8, 4.8, "Traditional and bridal mehendi expert.", "images/mehendi1.jpg"],
  ["Kavya", "Nail Artist", 4, 4.7, "Creative nail designs and chrome finishes.", "images/nail4.jpg"],
  ["Pooja", "Mehendi Artist", 5, 4.8, "Arabic and minimal mehendi specialist.", "images/mehendi4.jpg"]
];

function seedProviders() {
  const findByName = db.prepare("SELECT id FROM providers WHERE name = ?");
  const insert = db.prepare(
    `INSERT INTO providers (name, specialty, experience_years, rating, bio, image, available)
     VALUES (?, ?, ?, ?, ?, ?, 1)`
  );
  const update = db.prepare(
    `UPDATE providers SET
       specialty = COALESCE(specialty, ?),
       experience_years = COALESCE(experience_years, ?),
       rating = COALESCE(rating, ?),
       bio = COALESCE(bio, ?),
       image = COALESCE(image, ?)
     WHERE id = ?`
  );
  PROVIDER_SEED.forEach((p) => {
    const row = findByName.get(p[0]);
    if (!row) {
      insert.run(p[0], p[1], p[2], p[3], p[4], p[5]);
    } else {
      update.run(p[1], p[2], p[3], p[4], p[5], row.id);
    }
  });
}

const PROVIDER_SERVICE_SEED = {
  Ananya: ["Nail Art"],
  Meera: ["Mehendi Design"],
  Kavya: ["Nail Art"],
  Pooja: ["Mehendi Design"]
};

function seedProviderServices() {
  const services = db.prepare("SELECT name FROM services").all();
  if (!services.length) return;
  const insert = db.prepare(
    "INSERT OR IGNORE INTO provider_services (provider_id, service_name) VALUES (?, ?)"
  );
  const providers = db.prepare("SELECT id, name FROM providers").all();
  providers.forEach((p) => {
    const keywords = PROVIDER_SERVICE_SEED[p.name];
    if (!keywords) return;
    const already = db
      .prepare("SELECT COUNT(*) AS c FROM provider_services WHERE provider_id = ?")
      .get(p.id).c;
    if (already > 0) return;
    services
      .filter((s) =>
        keywords.some((k) => String(s.name).toLowerCase().startsWith(k.toLowerCase()))
      )
      .forEach((s) => insert.run(p.id, s.name));
  });
}

function seedDemo() {
  const userCount = db.prepare("SELECT COUNT(*) AS c FROM users").get().c;
  if (userCount > 1) return; // demo data already present

  const makeUser = (name, email, phone, password, role, points) => {
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(password, salt, 64).toString("hex");
    const info = db
      .prepare(
        "INSERT INTO users (name, email, phone, password_hash, role, points) VALUES (?, ?, ?, ?, ?, ?)"
      )
      .run(name, email, phone, `scrypt$${salt}$${derived}`, role, points);
    return Number(info.lastInsertRowid);
  };

  const priya = makeUser("Priya Sharma", "customer@beautynest.com", "9800000001", "customer123", "customer", 140);
  const sneha = makeUser("Sneha Rao", "sneha@example.com", "9800000002", "sneha123", "customer", 60);
  const providerUser = makeUser("Ananya Nair", "provider@beautynest.com", "9800000003", "provider123", "provider", 0);

  // Link the provider account to its provider profile row
  db.prepare("UPDATE providers SET user_id = ? WHERE name = 'Ananya'").run(providerUser);

  const insertBooking = db.prepare(
    `INSERT INTO bookings
     (code, user_id, name, phone, service, professional, date, time, payment, address, request, price, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  [
    ["BN1001", priya, "Priya Sharma", "9800000001", "Nail Art 1", "Ananya", "2026-11-02", "10:00", "home", "12 Rose Villa, MG Road, Bengaluru", "Please use pink tones", 499, "Completed"],
    ["BN1002", priya, "Priya Sharma", "9800000001", "Mehendi Design 4", "Meera", "2026-11-10", "15:00", "online", "12 Rose Villa, MG Road, Bengaluru", "Bridal mehendi", 399, "Accepted"],
    ["BN1003", sneha, "Sneha Rao", "9800000002", "Nail Art 4", "Kavya", "2026-11-15", "12:00", "home", "8 Lake View, Koramangala, Bengaluru", "", 599, "In Progress"],
    ["BN1004", sneha, "Sneha Rao", "9800000002", "Mehendi Design 8", "Pooja", "2026-11-20", "16:00", "home", "8 Lake View, Koramangala, Bengaluru", "Arabic style", 399, "Pending"],
    ["BN1005", priya, "Priya Sharma", "9800000001", "Nail Art 6", "Ananya", "2026-10-05", "11:00", "home", "12 Rose Villa, MG Road, Bengaluru", "", 699, "Rejected"]
  ].forEach((b) => insertBooking.run(...b));

  const insertOrder = db.prepare(
    `INSERT INTO orders (code, user_id, name, phone, address, city, pincode, total, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const insertOrderItem = db.prepare(
    "INSERT INTO order_items (order_id, name, price, quantity) VALUES (?, ?, ?, ?)"
  );
  const addOrder = (code, userId, name, phone, address, city, pincode, status, items) => {
    const total = items.reduce((s, i) => s + i[1] * i[2], 0);
    const info = insertOrder.run(code, userId, name, phone, address, city, pincode, total, status);
    const orderId = Number(info.lastInsertRowid);
    items.forEach((i) => insertOrderItem.run(orderId, i[0], i[1], i[2]));
  };
  addOrder("ORD1001", priya, "Priya Sharma", "9800000001", "12 Rose Villa, MG Road", "Bengaluru", "560001", "Delivered", [
    ["Elegant Earrings 1", 300, 1],
    ["Hair Accessory 3", 300, 2]
  ]);
  addOrder("ORD1002", sneha, "Sneha Rao", "9800000002", "8 Lake View, Koramangala", "Bengaluru", "560034", "Preparing", [
    ["Designer Bangles 2", 300, 1],
    ["Elegant Earrings 5", 500, 1]
  ]);
  addOrder("ORD1003", priya, "Priya Sharma", "9800000001", "12 Rose Villa, MG Road", "Bengaluru", "560001", "Placed", [
    ["Hair Accessory 1", 200, 3]
  ]);

  const insertMessage = db.prepare(
    "INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)"
  );
  [
    ["Riya", "riya@example.com", "9811111111", "Bridal package", "Do you offer a bridal package with nail art and mehendi?"],
    ["Aisha", "aisha@example.com", "9822222222", "Delivery time", "How long does accessory delivery take within Bengaluru?"],
    ["Neha", "neha@example.com", null, "Feedback", "Loved my last appointment. Thank you BeautyNest!"]
  ].forEach((m) => insertMessage.run(...m));

  const insertQuote = db.prepare(
    "INSERT INTO quotes (user_id, service, request, budget, provider_quote, status) VALUES (?, ?, ?, ?, ?, ?)"
  );
  insertQuote.run(priya, "Bridal Mehendi", "Full bridal mehendi for both hands and feet.", 3000, 3200, "Sent");
  insertQuote.run(sneha, "3D Nail Art", "3D nail art for 10 fingers with gems.", 1500, 1700, "Accepted");

  db.prepare("INSERT INTO packages (user_id, name, items, total, status) VALUES (?, ?, ?, ?, ?)").run(
    priya,
    "Glow Package",
    JSON.stringify([
      { name: "Nail Art 1", price: 499 },
      { name: "Mehendi Design 4", price: 399 }
    ]),
    898,
    "Created"
  );

  db.prepare("INSERT INTO passes (user_id, pass_name, price, status) VALUES (?, ?, ?, ?)").run(
    sneha,
    "All-in-One Pass",
    999,
    "Active"
  );

  db.prepare("INSERT INTO swaps (user_id, order_code, file_name, status) VALUES (?, ?, ?, ?)").run(
    priya,
    "ORD1001",
    "new-design.png",
    "Requested"
  );

  db.prepare(
    "INSERT INTO split_payments (user_id, total, members, per_person, status) VALUES (?, ?, ?, ?, ?)"
  ).run(sneha, 999, 3, 333, "Confirmed");

  db.prepare(
    "INSERT INTO designs (user_id, service, description, date, time, image_name, status) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).run(priya, "Nail Art", "Custom floral nail art with gold accents.", "2026-12-01", "13:00", "custom-floral.jpg", "Submitted");

  db.prepare(
    "INSERT INTO reward_redemptions (user_id, reward_id, title, cost, status) VALUES (?, ?, ?, ?, ?)"
  ).run(priya, "discount50", "₹50 off next booking", 100, "Redeemed");

  console.log("[BeautyNest] Seeded demo data (customers, bookings, orders, messages, etc.).");
}

function seedIfEmpty() {
  seedServiceAreas();
  seedUsers();
  seedRewards();
  seedProviders();
  seedDemo();
  const count = db.prepare("SELECT COUNT(*) AS c FROM services").get().c;
  if (count > 0) {
    seedProviderServices();
    return;
  }

  const insertService = db.prepare(
    "INSERT INTO services (name, category, price, description, image) VALUES (?, ?, ?, ?, ?)"
  );
  NAIL_PRICES.forEach((price, i) => {
    insertService.run(
      `Nail Art ${i + 1}`,
      "Nail Art",
      price,
      "Beautiful nail art design",
      `images/nail${i + 1}.jpg`
    );
  });
  for (let i = 1; i <= 18; i++) {
    insertService.run(
      `Mehendi Design ${i}`,
      "Mehendi",
      399,
      "Beautiful traditional mehendi",
      `images/mehendi${i}.jpg`
    );
  }

  const insertAccessory = db.prepare(
    "INSERT INTO accessories (name, category, price, description, image, stock) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const stockOverrides = {
    "Elegant Earrings 1": 3,
    "Elegant Earrings 2": 5,
    "Hair Accessory 1": 4,
    "Designer Bangles 1": 2
  };
  EARRING_PRICES.forEach((price, i) => {
    const name = `Elegant Earrings ${i + 1}`;
    insertAccessory.run(
      name,
      "earrings",
      price,
      "Beautiful stylish earrings",
      `images/earrings${i + 1}.jpg`,
      stockOverrides[name] ?? 10
    );
  });
  HAIR_PRICES.forEach((price, i) => {
    const name = `Hair Accessory ${i + 1}`;
    insertAccessory.run(
      name,
      "hair",
      price,
      "Beautiful hair accessory",
      `images/hair${i + 1}.jpg`,
      stockOverrides[name] ?? 10
    );
  });
  BANGLE_PRICES.forEach((price, i) => {
    const name = `Designer Bangles ${i + 1}`;
    insertAccessory.run(
      name,
      "bangles",
      price,
      "Beautiful stylish bangles",
      `images/bangles${i + 1}.jpg`,
      stockOverrides[name] ?? 10
    );
  });

  const insertReview = db.prepare(
    "INSERT INTO reviews (name, service, rating, review) VALUES (?, ?, ?, ?)"
  );
  insertReview.run(
    "Priya",
    "Nail Art",
    5,
    "The nail art service was amazing. The beautician was very professional and arrived on time."
  );
  insertReview.run(
    "Ananya",
    "Mehendi",
    5,
    "Beautiful mehendi design. I really loved the service."
  );
  insertReview.run(
    "Sneha",
    "Accessories Delivery",
    4,
    "Accessories were delivered quickly and the quality was excellent."
  );

  seedProviderServices();

  console.log("[BeautyNest] Database seeded.");
}

module.exports = { db, initDb, DB_FILE };
