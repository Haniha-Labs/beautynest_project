"use strict";

const crypto = require("node:crypto");
const { db } = require("./db");
const {
  hashPassword,
  verifyPassword,
  createSession,
  destroySession,
  publicUser
} = require("./auth");
const { HttpError } = require("./http-utils");

/* ------------------------------------------------------------------ *
 * Small helpers
 * ------------------------------------------------------------------ */

function requireAuth(ctx) {
  if (!ctx.user) throw new HttpError(401, "Please log in to continue.");
  return ctx.user;
}

function requireProvider(ctx) {
  const user = requireAuth(ctx);
  if (user.role !== "provider" && user.role !== "admin") {
    throw new HttpError(403, "Provider account required.");
  }
  return user;
}

function requireAdmin(ctx) {
  const user = requireAuth(ctx);
  if (user.role !== "admin") {
    throw new HttpError(403, "Admin account required.");
  }
  return user;
}

/* Resolve the professional name a provider account is tied to. Bookings store
 * the professional as a name string, so we map user -> providers row. */
function getProviderName(user) {
  const byUser = db
    .prepare("SELECT id, name FROM providers WHERE user_id = ?")
    .get(user.id);
  if (byUser && byUser.name) return byUser.name;

  const byName = db
    .prepare("SELECT id, name FROM providers WHERE name = ?")
    .get(user.name);
  if (byName && byName.name) {
    db.prepare("UPDATE providers SET user_id = ? WHERE id = ?").run(
      user.id,
      byName.id
    );
    return byName.name;
  }
  return null;
}

const UNASSIGNED_PROFESSIONAL = "Any Available Professional";

function withCode(prefix, insertFn, updateFn) {
  const temp = crypto.randomUUID();
  const info = insertFn(temp);
  const id = Number(info.lastInsertRowid);
  const code = prefix + (1000 + id);
  updateFn(code, id);
  return code;
}

const REWARD_FALLBACK = [
  { id: "discount50", title: "₹50 off next booking", cost: 100 },
  { id: "freeupgrade", title: "Free Nail Art upgrade", cost: 150 },
  { id: "accessorygift", title: "Surprise accessory gift", cost: 200 },
  { id: "royalglam", title: "Royal Glam makeover", cost: 400 }
];

function getRewards() {
  const rows = db
    .prepare("SELECT id, title, description, cost, icon FROM rewards WHERE active = 1 ORDER BY cost")
    .all();
  return rows.length ? rows : REWARD_FALLBACK;
}

/* ------------------------------------------------------------------ *
 * Route definitions
 * ------------------------------------------------------------------ */

const routes = [];
const add = (method, path, handler, opts = {}) =>
  routes.push({ method, path, handler, ...opts });

/* ------------------------------ health ------------------------------ */

add("GET", "/api/health", () => ({
  status: "ok",
  service: "BeautyNest API",
  time: new Date().toISOString()
}));

/* ------------------------------- auth ------------------------------- */

add("POST", "/api/auth/register", async (ctx) => {
  const { name, email, phone, password, role, gender } = ctx.body;
  if (!name || !email || !password) {
    throw new HttpError(400, "Name, email and password are required.");
  }
  if (String(password).length < 6) {
    throw new HttpError(400, "Password must be at least 6 characters.");
  }
  const normalizedEmail = String(email).trim().toLowerCase();
  const exists = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(normalizedEmail);
  if (exists) throw new HttpError(409, "An account with this email already exists.");

  const safeRole = ["customer", "provider", "admin"].includes(role) ? role : "customer";
  const safeGender = gender === "male" || gender === "female" ? gender : (gender ? String(gender).trim() : null);
  const info = db
    .prepare(
      "INSERT INTO users (name, email, phone, password_hash, role, gender) VALUES (?, ?, ?, ?, ?, ?)"
    )
    .run(
      String(name).trim(),
      normalizedEmail,
      phone ? String(phone).trim() : null,
      hashPassword(String(password)),
      safeRole,
      safeGender
    );
  const user = db
    .prepare("SELECT * FROM users WHERE id = ?")
    .get(Number(info.lastInsertRowid));
  const token = createSession(user.id);
  ctx.setSessionCookie(token);
  return { user: publicUser(user) };
});

add("POST", "/api/auth/login", async (ctx) => {
  const { email, password } = ctx.body;
  if (!email || !password) {
    throw new HttpError(400, "Email and password are required.");
  }
  const user = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(String(email).trim().toLowerCase());
  if (!user || !verifyPassword(String(password), user.password_hash)) {
    throw new HttpError(401, "Invalid email or password.");
  }
  const token = createSession(user.id);
  ctx.setSessionCookie(token);
  return { user: publicUser(user) };
});

add("POST", "/api/auth/logout", (ctx) => {
  if (ctx.token) destroySession(ctx.token);
  ctx.clearSessionCookie();
  return { ok: true };
});

add("GET", "/api/auth/me", (ctx) => {
  if (!ctx.user) return { user: null };
  return { user: publicUser(ctx.user) };
});

add("POST", "/api/auth/google", async (ctx) => {
  const b = ctx.body || {};
  const idToken = String(b.credential || b.id_token || b.token || "").trim();
  if (!idToken) {
    throw new HttpError(400, "Google credential is required.");
  }
  let payload;
  try {
    const resp = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(idToken));
    if (!resp.ok) throw new Error("Invalid token");
    payload = await resp.json();
  } catch (e) {
    throw new HttpError(401, "Invalid Google token.");
  }
  if (!payload.email || payload.email_verified === "false") {
    throw new HttpError(401, "Google email not verified.");
  }
  const email = String(payload.email).trim().toLowerCase();
  let user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user) {
    const name = payload.name || email.split("@")[0];
    const info = db
      .prepare(
        "INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)"
      )
      .run(name, email, payload.phone_number || null, hashPassword(crypto.randomBytes(16).toString("hex")), "customer");
    user = db.prepare("SELECT * FROM users WHERE id = ?").get(Number(info.lastInsertRowid));
  }
  const token = createSession(user.id);
  ctx.setSessionCookie(token);
  return { user: publicUser(user) };
});

/* ----------------------------- services ----------------------------- */

add("GET", "/api/services", (ctx) => {
  const { category } = ctx.query;
  const rows = category
    ? db.prepare("SELECT * FROM services WHERE category = ? ORDER BY id").all(category)
    : db.prepare("SELECT * FROM services ORDER BY id").all();
  return { services: rows };
});

add("GET", "/api/services/:id", (ctx) => {
  const row = db
    .prepare("SELECT * FROM services WHERE id = ?")
    .get(Number(ctx.params.id));
  if (!row) throw new HttpError(404, "Service not found.");
  return { service: row };
});

/* ---------------------------- providers ----------------------------- */

add("GET", "/api/providers", () => ({
  providers: db.prepare("SELECT * FROM providers ORDER BY id").all()
}));

/* --------------------------- accessories ---------------------------- */

add("GET", "/api/accessories", (ctx) => {
  const { category } = ctx.query;
  const rows = category
    ? db
        .prepare("SELECT * FROM accessories WHERE category = ? ORDER BY id")
        .all(category)
    : db.prepare("SELECT * FROM accessories ORDER BY id").all();
  return { accessories: rows };
});

/* ------------------------------- cart ------------------------------- */

add("GET", "/api/cart", (ctx) => {
  const user = requireAuth(ctx);
  const items = db
    .prepare("SELECT * FROM cart_items WHERE user_id = ? ORDER BY id")
    .all(user.id);
  return { items, total: items.reduce((s, i) => s + i.price * i.quantity, 0) };
});

add("POST", "/api/cart", (ctx) => {
  const user = requireAuth(ctx);
  const { accessoryId, name, price, quantity } = ctx.body;
  const qty = Math.max(1, Number(quantity) || 1);

  let itemName = name;
  let itemPrice = Number(price);
  let itemId = accessoryId ? Number(accessoryId) : null;

  if (itemId) {
    const accessory = db
      .prepare("SELECT * FROM accessories WHERE id = ?")
      .get(itemId);
    if (!accessory) throw new HttpError(404, "Accessory not found.");
    if (accessory.stock <= 0) throw new HttpError(409, "Item is out of stock.");
    itemName = accessory.name;
    itemPrice = accessory.price;
  }

  if (!itemName || !itemPrice) {
    throw new HttpError(400, "An accessory id or name and price are required.");
  }

  const existing = itemId
    ? db
        .prepare("SELECT * FROM cart_items WHERE user_id = ? AND accessory_id = ?")
        .get(user.id, itemId)
    : db
        .prepare("SELECT * FROM cart_items WHERE user_id = ? AND name = ?")
        .get(user.id, itemName);

  if (existing) {
    db.prepare("UPDATE cart_items SET quantity = quantity + ? WHERE id = ?").run(
      qty,
      existing.id
    );
  } else {
    db.prepare(
      "INSERT INTO cart_items (user_id, accessory_id, name, price, quantity) VALUES (?, ?, ?, ?, ?)"
    ).run(user.id, itemId, itemName, itemPrice, qty);
  }

  if (itemId) {
    db.prepare("UPDATE accessories SET stock = MAX(stock - ?, 0) WHERE id = ?").run(
      qty,
      itemId
    );
  }

  const items = db
    .prepare("SELECT * FROM cart_items WHERE user_id = ? ORDER BY id")
    .all(user.id);
  return { items, total: items.reduce((s, i) => s + i.price * i.quantity, 0) };
});

add("PUT", "/api/cart/:id", (ctx) => {
  const user = requireAuth(ctx);
  const quantity = Math.max(1, Number(ctx.body.quantity) || 1);
  const item = db
    .prepare("SELECT * FROM cart_items WHERE id = ? AND user_id = ?")
    .get(Number(ctx.params.id), user.id);
  if (!item) throw new HttpError(404, "Cart item not found.");
  db.prepare("UPDATE cart_items SET quantity = ? WHERE id = ?").run(
    quantity,
    item.id
  );
  return { ok: true };
});

add("DELETE", "/api/cart/:id", (ctx) => {
  const user = requireAuth(ctx);
  const item = db
    .prepare("SELECT * FROM cart_items WHERE id = ? AND user_id = ?")
    .get(Number(ctx.params.id), user.id);
  if (item && item.accessory_id) {
    db.prepare(
      "UPDATE accessories SET stock = stock + ? WHERE id = ?"
    ).run(item.quantity, item.accessory_id);
  }
  db.prepare("DELETE FROM cart_items WHERE id = ? AND user_id = ?").run(
    Number(ctx.params.id),
    user.id
  );
  return { ok: true };
});

/* ----------------------------- wishlist ----------------------------- */

add("GET", "/api/wishlist", (ctx) => {
  const user = requireAuth(ctx);
  const items = db
    .prepare("SELECT * FROM wishlist_items WHERE user_id = ? ORDER BY id")
    .all(user.id);
  return { items };
});

add("POST", "/api/wishlist", (ctx) => {
  const user = requireAuth(ctx);
  const { accessoryId, name, price } = ctx.body;
  let itemName = name;
  let itemPrice = Number(price);
  let itemId = accessoryId ? Number(accessoryId) : null;

  if (itemId) {
    const accessory = db
      .prepare("SELECT * FROM accessories WHERE id = ?")
      .get(itemId);
    if (!accessory) throw new HttpError(404, "Accessory not found.");
    itemName = accessory.name;
    itemPrice = accessory.price;
  }
  if (!itemName || !itemPrice) {
    throw new HttpError(400, "An accessory id or name and price are required.");
  }

  const existing = db
    .prepare("SELECT id FROM wishlist_items WHERE user_id = ? AND name = ?")
    .get(user.id, itemName);
  if (existing) throw new HttpError(409, "This item is already in your wishlist.");

  db.prepare(
    "INSERT INTO wishlist_items (user_id, accessory_id, name, price) VALUES (?, ?, ?, ?)"
  ).run(user.id, itemId, itemName, itemPrice);
  const items = db
    .prepare("SELECT * FROM wishlist_items WHERE user_id = ? ORDER BY id")
    .all(user.id);
  return { items };
});

add("DELETE", "/api/wishlist/:id", (ctx) => {
  const user = requireAuth(ctx);
  db.prepare("DELETE FROM wishlist_items WHERE id = ? AND user_id = ?").run(
    Number(ctx.params.id),
    user.id
  );
  return { ok: true };
});

/* ------------------------------ bookings ---------------------------- */

add("POST", "/api/bookings", (ctx) => {
  const b = ctx.body;
  const user = requireAuth(ctx);

  if (!b.service) {
    throw new HttpError(400, "Please choose a service.");
  }

  const typedName = b.name ? String(b.name).trim() : "";
  if (
    !typedName ||
    typedName.toLowerCase() !== String(user.name).trim().toLowerCase()
  ) {
    throw new HttpError(
      400,
      "The name must match your registered account name."
    );
  }

  const dateStr = b.date ? String(b.date) : "";
  if (!dateStr) {
    throw new HttpError(400, "Please choose a booking date.");
  }
  const chosen = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (Number.isNaN(chosen.getTime()) || chosen < today) {
    throw new HttpError(
      400,
      "Please choose today or a future date. Past dates are not allowed."
    );
  }

  const name = user.name;
  const phone = user.phone || (b.phone ? String(b.phone) : null);
  const price = Number(b.price) || 0;
  const code = withCode(
    "BN",
    (temp) =>
      db
        .prepare(
          `INSERT INTO bookings
           (code, user_id, name, phone, service, professional, date, time, payment, address, request, price)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .run(
          temp,
          user.id,
          name,
          phone,
          String(b.service),
          b.professional || "Any Available Professional",
          b.date || null,
          b.time || null,
          b.payment || "home",
          b.address || null,
          b.request || null,
          price
        ),
    (code, id) => db.prepare("UPDATE bookings SET code = ? WHERE id = ?").run(code, id)
  );

  if (ctx.user) {
    db.prepare("UPDATE users SET points = points + 20 WHERE id = ?").run(
      ctx.user.id
    );
  }

  const booking = db.prepare("SELECT * FROM bookings WHERE code = ?").get(code);
  return { booking };
});

add("GET", "/api/bookings", (ctx) => {
  const user = requireAuth(ctx);
  const rows = db
    .prepare("SELECT * FROM bookings WHERE user_id = ? ORDER BY id DESC")
    .all(user.id);
  return { bookings: rows };
});

add("GET", "/api/bookings/:code", (ctx) => {
  const row = db
    .prepare("SELECT * FROM bookings WHERE code = ?")
    .get(ctx.params.code);
  if (!row) throw new HttpError(404, "Booking not found.");
  return { booking: row };
});

/* --------------------------- provider side -------------------------- */

add("GET", "/api/provider/bookings", (ctx) => {
  const user = requireProvider(ctx);
  let rows;
  if (user.role === "admin") {
    rows = db.prepare("SELECT * FROM bookings ORDER BY id DESC").all();
  } else {
    const name = getProviderName(user);
    rows = name
      ? db
          .prepare(
            `SELECT * FROM bookings
             WHERE professional = ?
                OR professional IS NULL
                OR professional = ''
                OR professional = ?
             ORDER BY id DESC`
          )
          .all(name, UNASSIGNED_PROFESSIONAL)
      : [];
  }
  const summary = {
    total: rows.length,
    pending: rows.filter((r) => r.status === "Pending").length,
    accepted: rows.filter((r) => r.status === "Accepted").length,
    inProgress: rows.filter((r) => r.status === "In Progress").length,
    completed: rows.filter((r) => r.status === "Completed").length,
    rejected: rows.filter((r) => r.status === "Rejected").length
  };
  return { bookings: rows, summary };
});

add("PATCH", "/api/provider/bookings/:id", (ctx) => {
  const user = requireProvider(ctx);
  const { status } = ctx.body;
  const allowed = ["Pending", "Accepted", "In Progress", "Completed", "Rejected"];
  if (!allowed.includes(status)) {
    throw new HttpError(400, `Status must be one of: ${allowed.join(", ")}`);
  }
  const booking = db
    .prepare("SELECT * FROM bookings WHERE id = ?")
    .get(Number(ctx.params.id));
  if (!booking) throw new HttpError(404, "Booking not found.");
  if (user.role !== "admin") {
    const name = getProviderName(user);
    const unassigned =
      !booking.professional || booking.professional === UNASSIGNED_PROFESSIONAL;
    if (!unassigned && booking.professional !== name) {
      throw new HttpError(403, "This booking belongs to another professional.");
    }
  }
  db.prepare("UPDATE bookings SET status = ? WHERE id = ?").run(
    status,
    booking.id
  );
  return { ok: true, status };
});

/* ------------------------------- orders ----------------------------- */

add("POST", "/api/orders", (ctx) => {
  const b = ctx.body;
  if (!ctx.user) {
    throw new HttpError(401, "Please log in to place an order.");
  }

  let items = Array.isArray(b.items) ? b.items : null;
  if (!items) {
    const cartItems = db
      .prepare("SELECT * FROM cart_items WHERE user_id = ?")
      .all(ctx.user.id);
    if (cartItems.length) {
      items = cartItems.map((i) => ({
        name: i.name,
        price: i.price,
        quantity: i.quantity
      }));
    }
  }
  if (!items || items.length === 0) {
    throw new HttpError(400, "Your cart is empty.");
  }

  const total = items.reduce(
    (s, i) => s + Number(i.price) * Number(i.quantity || 1),
    0
  );

  // Customer identity always comes from the account, never from the request.
  const name = ctx.user.name;
  const phone = ctx.user.phone;
  const address = b.address || ctx.user.address;
  const city = b.city || ctx.user.city;
  const pincode = b.pincode || ctx.user.pincode;
  if (!address) {
    throw new HttpError(400, "A delivery address is required.");
  }

  const code = withCode(
    "ORD",
    (temp) =>
      db
        .prepare(
          `INSERT INTO orders (code, user_id, name, phone, address, city, pincode, total)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .run(
          temp,
          ctx.user.id,
          name,
          phone,
          address,
          city,
          pincode,
          total
        )
  ,
    (code, id) => db.prepare("UPDATE orders SET code = ? WHERE id = ?").run(code, id)
  );

  const order = db.prepare("SELECT * FROM orders WHERE code = ?").get(code);
  const insertItem = db.prepare(
    "INSERT INTO order_items (order_id, name, price, quantity) VALUES (?, ?, ?, ?)"
  );
  items.forEach((i) =>
    insertItem.run(order.id, i.name, Number(i.price), Number(i.quantity || 1))
  );

  db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(ctx.user.id);
  db.prepare("UPDATE users SET points = points + ? WHERE id = ?").run(
    Math.floor(total / 100),
    ctx.user.id
  );

  const orderItems = db
    .prepare("SELECT * FROM order_items WHERE order_id = ?")
    .all(order.id);
  return { order: { ...order, items: orderItems } };
});

add("GET", "/api/orders", (ctx) => {
  const user = requireAuth(ctx);
  const orders = db
    .prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC")
    .all(user.id);
  const withItems = orders.map((o) => ({
    ...o,
    items: db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(o.id)
  }));
  return { orders: withItems };
});

add("GET", "/api/orders/:code", (ctx) => {
  const user = requireAuth(ctx);
  const order = db
    .prepare("SELECT * FROM orders WHERE code = ?")
    .get(ctx.params.code);
  if (!order) throw new HttpError(404, "Order not found.");
  // A customer may only track their own order (never another person's name).
  if (user.role !== "admin" && order.user_id !== user.id) {
    throw new HttpError(404, "Order not found.");
  }
  const items = db
    .prepare("SELECT * FROM order_items WHERE order_id = ?")
    .all(order.id);
  const steps = ["Placed", "Confirmed", "Preparing", "Out for Delivery", "Delivered"];
  const currentIndex = Math.max(0, steps.indexOf(order.status));
  return {
    order: {
      ...order,
      items,
      tracking: steps.map((step, i) => ({
        step,
        completed: i <= currentIndex
      }))
    }
  };
});

/* ------------------------------ reviews ----------------------------- */

add("GET", "/api/reviews", () => ({
  reviews: db.prepare("SELECT * FROM reviews ORDER BY id DESC").all()
}));

add("POST", "/api/reviews", (ctx) => {
  const b = ctx.body;
  const user = requireAuth(ctx);
  let rating = Number(b.rating) || 5;
  rating = Math.min(5, Math.max(1, rating));
  if (!b.review || !String(b.review).trim()) {
    throw new HttpError(400, "Review text is required.");
  }
  const name = user.name;
  const info = db
    .prepare(
      "INSERT INTO reviews (user_id, name, service, rating, review) VALUES (?, ?, ?, ?, ?)"
    )
    .run(
      user.id,
      String(name).trim(),
      b.service || "General",
      rating,
      String(b.review).trim()
    );
  const review = db
    .prepare("SELECT * FROM reviews WHERE id = ?")
    .get(Number(info.lastInsertRowid));
  return { review };
});

/* ------------------------------ profile ----------------------------- */

add("GET", "/api/profile", (ctx) => {
  const user = requireAuth(ctx);
  return { user: publicUser(user) };
});

add("PUT", "/api/profile", (ctx) => {
  const user = requireAuth(ctx);
  const { name, phone, address, city, pincode, gender } = ctx.body;
  const safeGender =
    gender === "male" || gender === "female"
      ? gender
      : gender
      ? String(gender).trim()
      : null;
  db.prepare(
    `UPDATE users SET
       name = COALESCE(?, name),
       phone = COALESCE(?, phone),
       address = COALESCE(?, address),
       city = COALESCE(?, city),
       pincode = COALESCE(?, pincode),
       gender = COALESCE(?, gender)
     WHERE id = ?`
  ).run(
    name ? String(name).trim() : null,
    phone ?? null,
    address ?? null,
    city ?? null,
    pincode ?? null,
    safeGender,
    user.id
  );
  const updated = db.prepare("SELECT * FROM users WHERE id = ?").get(user.id);
  return { user: publicUser(updated) };
});

/* ------------------------------ contact ----------------------------- */

add("POST", "/api/contact", (ctx) => {
  const b = ctx.body;
  const user = requireAuth(ctx);
  if (!b.message || !String(b.message).trim()) {
    throw new HttpError(400, "A message is required.");
  }
  db.prepare(
    "INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)"
  ).run(
    String(user.name).trim(),
    String(b.email || user.email || "").trim(),
    b.phone || user.phone || null,
    b.subject || null,
    String(b.message).trim()
  );
  return { ok: true, message: "Your message has been sent successfully." };
});

/* ------------------------------- quotes ----------------------------- */

add("POST", "/api/quotes", (ctx) => {
  const b = ctx.body;
  const budget = Number(b.budget);
  if (!b.service || !b.request || !budget || budget <= 0) {
    throw new HttpError(400, "Service, requirement and a valid budget are required.");
  }
  const info = db
    .prepare(
      "INSERT INTO quotes (user_id, service, request, budget, provider_quote) VALUES (?, ?, ?, ?, ?)"
    )
    .run(
      ctx.user ? ctx.user.id : null,
      String(b.service),
      String(b.request).trim(),
      budget,
      budget + 200
    );
  const quote = db
    .prepare("SELECT * FROM quotes WHERE id = ?")
    .get(Number(info.lastInsertRowid));
  return { quote };
});

add("GET", "/api/quotes", (ctx) => {
  const user = requireAuth(ctx);
  return {
    quotes: db
      .prepare("SELECT * FROM quotes WHERE user_id = ? ORDER BY id DESC")
      .all(user.id)
  };
});

add("PATCH", "/api/quotes/:id", (ctx) => {
  const user = requireAuth(ctx);
  const status = ctx.body.status === "Rejected" ? "Rejected" : "Accepted";
  const quote = db
    .prepare("SELECT * FROM quotes WHERE id = ? AND user_id = ?")
    .get(Number(ctx.params.id), user.id);
  if (!quote) throw new HttpError(404, "Quote not found.");
  db.prepare("UPDATE quotes SET status = ? WHERE id = ?").run(status, quote.id);
  return { ok: true, status };
});

/* ------------------------------ rewards ----------------------------- */

add("GET", "/api/rewards", (ctx) => {
  const user = requireAuth(ctx);
  return { points: user.points, rewards: getRewards() };
});

add("POST", "/api/rewards/earn", (ctx) => {
  const user = requireAuth(ctx);
  const points = Math.max(0, Number(ctx.body.points) || 0);
  db.prepare("UPDATE users SET points = points + ? WHERE id = ?").run(
    points,
    user.id
  );
  const updated = db.prepare("SELECT points FROM users WHERE id = ?").get(user.id);
  return { points: updated.points, earned: points };
});

add("GET", "/api/rewards/history", (ctx) => {
  const user = requireAuth(ctx);
  const redemptions = db
    .prepare("SELECT id, reward_id, title, cost, status, created_at FROM reward_redemptions WHERE user_id = ? ORDER BY id DESC")
    .all(user.id);
  return { redemptions };
});

add("POST", "/api/rewards/redeem", (ctx) => {
  const user = requireAuth(ctx);
  const reward = db
    .prepare("SELECT id, title, cost FROM rewards WHERE id = ? AND active = 1")
    .get(String(ctx.body.rewardId || ""));
  if (!reward) throw new HttpError(404, "Reward not found.");
  if (user.points < reward.cost) {
    throw new HttpError(400, "Not enough Beauty Points for this reward.");
  }
  db.prepare("UPDATE users SET points = points - ? WHERE id = ?").run(
    reward.cost,
    user.id
  );
  db.prepare(
    "INSERT INTO reward_redemptions (user_id, reward_id, title, cost) VALUES (?, ?, ?, ?)"
  ).run(user.id, reward.id, reward.title, reward.cost);
  const updated = db.prepare("SELECT points FROM users WHERE id = ?").get(user.id);
  return { points: updated.points, reward };
});

/* ------------------------------ packages ---------------------------- */

add("POST", "/api/packages", (ctx) => {
  const b = ctx.body;
  const items = Array.isArray(b.items) ? b.items : [];
  if (items.length === 0) {
    throw new HttpError(400, "Select at least one service for your package.");
  }
  const total = items.reduce((s, i) => s + Number(i.price || 0), 0);
  const info = db
    .prepare(
      "INSERT INTO packages (user_id, name, items, total) VALUES (?, ?, ?, ?)"
    )
    .run(
      ctx.user ? ctx.user.id : null,
      b.name ? String(b.name).trim() : "Custom Package",
      JSON.stringify(items),
      total
    );
  const row = db
    .prepare("SELECT * FROM packages WHERE id = ?")
    .get(Number(info.lastInsertRowid));
  return { package: { ...row, items: JSON.parse(row.items) } };
});

add("GET", "/api/packages", (ctx) => {
  const user = requireAuth(ctx);
  const rows = db
    .prepare("SELECT * FROM packages WHERE user_id = ? ORDER BY id DESC")
    .all(user.id)
    .map((p) => ({ ...p, items: JSON.parse(p.items) }));
  return { packages: rows };
});

/* ------------------------------- passes ----------------------------- */

add("POST", "/api/passes", (ctx) => {
  const b = ctx.body;
  if (!b.passName) throw new HttpError(400, "A pass name is required.");
  const info = db
    .prepare("INSERT INTO passes (user_id, pass_name, price) VALUES (?, ?, ?)")
    .run(
      ctx.user ? ctx.user.id : null,
      String(b.passName).trim(),
      Number(b.price) || 0
    );
  const pass = db
    .prepare("SELECT * FROM passes WHERE id = ?")
    .get(Number(info.lastInsertRowid));
  return { pass };
});

add("GET", "/api/passes", (ctx) => {
  const user = requireAuth(ctx);
  return {
    passes: db
      .prepare("SELECT * FROM passes WHERE user_id = ? ORDER BY id DESC")
      .all(user.id)
  };
});

/* ------------------------------- swaps ------------------------------ */

add("POST", "/api/swaps", (ctx) => {
  const b = ctx.body;
  if (!b.fileName) throw new HttpError(400, "Please choose a design to swap.");
  const info = db
    .prepare(
      "INSERT INTO swaps (user_id, order_code, file_name) VALUES (?, ?, ?)"
    )
    .run(
      ctx.user ? ctx.user.id : null,
      b.orderCode || null,
      String(b.fileName).trim()
    );
  const swap = db
    .prepare("SELECT * FROM swaps WHERE id = ?")
    .get(Number(info.lastInsertRowid));
  return { swap };
});

add("GET", "/api/swaps", (ctx) => {
  const user = requireAuth(ctx);
  return {
    swaps: db
      .prepare("SELECT * FROM swaps WHERE user_id = ? ORDER BY id DESC")
      .all(user.id)
  };
});

/* -------------------------- split payments -------------------------- */

add("POST", "/api/split-payments", (ctx) => {
  const total = Number(ctx.body.total);
  const members = Math.max(2, Number(ctx.body.members) || 2);
  if (!total || total <= 0) throw new HttpError(400, "A valid amount is required.");
  const perPerson = Math.round((total / members) * 100) / 100;
  const info = db
    .prepare(
      "INSERT INTO split_payments (user_id, total, members, per_person) VALUES (?, ?, ?, ?)"
    )
    .run(ctx.user ? ctx.user.id : null, total, members, perPerson);
  const split = db
    .prepare("SELECT * FROM split_payments WHERE id = ?")
    .get(Number(info.lastInsertRowid));
  return { split };
});

add("GET", "/api/split-payments", (ctx) => {
  const user = requireAuth(ctx);
  return {
    splits: db
      .prepare("SELECT * FROM split_payments WHERE user_id = ? ORDER BY id DESC")
      .all(user.id)
  };
});

/* --------------------------- custom designs ------------------------- */

add("POST", "/api/designs", (ctx) => {
  const b = ctx.body;
  if (!b.service) throw new HttpError(400, "Please choose a service.");
  const info = db
    .prepare(
      `INSERT INTO designs (user_id, service, description, date, time, image_name)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      ctx.user ? ctx.user.id : null,
      String(b.service),
      b.description || null,
      b.date || null,
      b.time || null,
      b.imageName || null
    );
  const design = db
    .prepare("SELECT * FROM designs WHERE id = ?")
    .get(Number(info.lastInsertRowid));
  return { design };
});

add("GET", "/api/designs", (ctx) => {
  const user = requireAuth(ctx);
  return {
    designs: db
      .prepare("SELECT * FROM designs WHERE user_id = ? ORDER BY id DESC")
      .all(user.id)
  };
});

/* --------------------------- service areas -------------------------- */

add("GET", "/api/service-area", (ctx) => {
  const { pincode } = ctx.query;
  if (!pincode || !/^\d{6}$/.test(String(pincode))) {
    throw new HttpError(400, "Please enter a valid 6-digit pincode.");
  }
  const row = db
    .prepare("SELECT * FROM service_areas WHERE pincode = ?")
    .get(String(pincode));
  return {
    pincode: String(pincode),
    available: !!row && row.available === 1,
    area: row ? row.area : null
  };
});

/* ----------------------------- calendar ----------------------------- */

add("GET", "/api/calendar", (ctx) => {
  const user = requireAuth(ctx);
  const bookings = db
    .prepare(
      "SELECT code, service, date, time, status FROM bookings WHERE user_id = ? AND date IS NOT NULL"
    )
    .all(user.id);
  const events = bookings.map((b) => ({
    date: b.date,
    time: b.time,
    title: b.service,
    details: `Booking ${b.code} • ${b.status}`
  }));
  return { events };
});

/* ----------------------------- countdown ---------------------------- */

add("GET", "/api/countdown", (ctx) => {
  const user = requireAuth(ctx);
  const booking = db
    .prepare(
      `SELECT * FROM bookings
       WHERE user_id = ? AND date IS NOT NULL AND date >= date('now')
       ORDER BY date ASC, time ASC LIMIT 1`
    )
    .get(user.id);
  return { booking: booking || null };
});

/* ------------------------------ admin ------------------------------ */

add("GET", "/api/admin/summary", (ctx) => {
  requireAdmin(ctx);
  const count = (sql) => db.prepare(sql).get().c;
  const revenue = db.prepare("SELECT COALESCE(SUM(total), 0) AS s FROM orders").get().s;
  const points = db.prepare("SELECT COALESCE(SUM(points), 0) AS s FROM users").get().s;
  const byRole = db
    .prepare("SELECT role, COUNT(*) AS c FROM users GROUP BY role")
    .all()
    .reduce((acc, r) => ((acc[r.role] = r.c), acc), {});
  return {
    summary: {
      users: count("SELECT COUNT(*) AS c FROM users"),
      customers: byRole.customer || 0,
      providers: byRole.provider || 0,
      admins: byRole.admin || 0,
      services: count("SELECT COUNT(*) AS c FROM services"),
      accessories: count("SELECT COUNT(*) AS c FROM accessories"),
      bookings: count("SELECT COUNT(*) AS c FROM bookings"),
      orders: count("SELECT COUNT(*) AS c FROM orders"),
      reviews: count("SELECT COUNT(*) AS c FROM reviews"),
      messages: count("SELECT COUNT(*) AS c FROM contact_messages"),
      quotes: count("SELECT COUNT(*) AS c FROM quotes"),
      packages: count("SELECT COUNT(*) AS c FROM packages"),
      passes: count("SELECT COUNT(*) AS c FROM passes"),
      swaps: count("SELECT COUNT(*) AS c FROM swaps"),
      splits: count("SELECT COUNT(*) AS c FROM split_payments"),
      designs: count("SELECT COUNT(*) AS c FROM designs"),
      redemptions: count("SELECT COUNT(*) AS c FROM reward_redemptions"),
      revenue: revenue,
      points: points
    }
  };
});

add("GET", "/api/admin/users", (ctx) => {
  requireAdmin(ctx);
  return {
    users: db
      .prepare(
        "SELECT id, name, email, phone, role, points, created_at FROM users ORDER BY id"
      )
      .all()
  };
});

add("PATCH", "/api/admin/users/:id/role", (ctx) => {
  requireAdmin(ctx);
  const role = ["customer", "provider", "admin"].includes(ctx.body.role)
    ? ctx.body.role
    : "customer";
  const user = db
    .prepare("SELECT id FROM users WHERE id = ?")
    .get(Number(ctx.params.id));
  if (!user) throw new HttpError(404, "User not found.");
  db.prepare("UPDATE users SET role = ? WHERE id = ?").run(role, user.id);
  return { ok: true, id: user.id, role };
});

add("DELETE", "/api/admin/users/:id", (ctx) => {
  requireAdmin(ctx);
  const user = db
    .prepare("SELECT id, role FROM users WHERE id = ?")
    .get(Number(ctx.params.id));
  if (!user) throw new HttpError(404, "User not found.");
  if (user.role === "admin") {
    throw new HttpError(400, "Admin accounts cannot be deleted.");
  }
  db.prepare("DELETE FROM users WHERE id = ?").run(user.id);
  return { ok: true, id: user.id };
});

add("GET", "/api/admin/orders", (ctx) => {
  requireAdmin(ctx);
  const orders = db.prepare("SELECT * FROM orders ORDER BY id DESC").all();
  const withItems = orders.map((o) => ({
    ...o,
    items: db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(o.id)
  }));
  return { orders: withItems };
});

add("PATCH", "/api/admin/orders/:id/status", (ctx) => {
  requireAdmin(ctx);
  const status = String(ctx.body.status || "").trim();
  if (!status) throw new HttpError(400, "A status is required.");
  const order = db
    .prepare("SELECT * FROM orders WHERE id = ?")
    .get(Number(ctx.params.id));
  if (!order) throw new HttpError(404, "Order not found.");
  db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, order.id);
  return { ok: true, id: order.id, status };
});

add("GET", "/api/admin/messages", (ctx) => {
  requireAdmin(ctx);
  return {
    messages: db
      .prepare("SELECT * FROM contact_messages ORDER BY id DESC")
      .all()
  };
});

add("DELETE", "/api/admin/messages/:id", (ctx) => {
  requireAdmin(ctx);
  db.prepare("DELETE FROM contact_messages WHERE id = ?").run(
    Number(ctx.params.id)
  );
  return { ok: true };
});

add("GET", "/api/admin/reviews", (ctx) => {
  requireAdmin(ctx);
  return { reviews: db.prepare("SELECT * FROM reviews ORDER BY id DESC").all() };
});

add("GET", "/api/admin/redemptions", (ctx) => {
  requireAdmin(ctx);
  const redemptions = db
    .prepare(
      `SELECT r.id, r.title, r.cost, r.status, r.created_at,
              u.name AS user_name, u.email AS user_email
       FROM reward_redemptions r
       LEFT JOIN users u ON u.id = r.user_id
       ORDER BY r.id DESC`
    )
    .all();
  return { redemptions };
});

add("DELETE", "/api/admin/reviews/:id", (ctx) => {
  requireAdmin(ctx);
  db.prepare("DELETE FROM reviews WHERE id = ?").run(Number(ctx.params.id));
  return { ok: true };
});

add("PATCH", "/api/admin/accessories/:id/stock", (ctx) => {
  requireAdmin(ctx);
  const stock = Math.max(0, Number(ctx.body.stock) || 0);
  const accessory = db
    .prepare("SELECT id FROM accessories WHERE id = ?")
    .get(Number(ctx.params.id));
  if (!accessory) throw new HttpError(404, "Accessory not found.");
  db.prepare("UPDATE accessories SET stock = ? WHERE id = ?").run(
    stock,
    accessory.id
  );
  return { ok: true, id: accessory.id, stock };
});

add("PATCH", "/api/admin/services/:id/price", (ctx) => {
  requireAdmin(ctx);
  const price = Math.max(0, Number(ctx.body.price) || 0);
  const service = db
    .prepare("SELECT id FROM services WHERE id = ?")
    .get(Number(ctx.params.id));
  if (!service) throw new HttpError(404, "Service not found.");
  db.prepare("UPDATE services SET price = ? WHERE id = ?").run(price, service.id);
  return { ok: true, id: service.id, price };
});

module.exports = { routes };
