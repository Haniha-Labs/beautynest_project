/* ==========================================================================
   BeautyNest API client
   --------------------------------------------------------------------------
   Talks to the Node backend. When the site is opened through the backend
   (http://localhost:3000) it uses the same origin at /api. If a page is opened
   directly from disk it falls back to the local backend server.
   ========================================================================== */

(function (global) {
  "use strict";

  var SERVED = location.protocol === "http:" || location.protocol === "https:";
  var BACKEND_PORT = "3000";
  var ON_BACKEND =
    SERVED && (location.port === BACKEND_PORT || location.port === "");
  var API_BASE = ON_BACKEND
    ? "/api"
    : "http://" + (location.hostname || "localhost") + ":" + BACKEND_PORT + "/api";

  async function request(path, options) {
    options = options || {};
    var res;
    try {
      res = await fetch(API_BASE + path, {
        method: options.method || "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined
      });
    } catch (networkError) {
      var offline = new Error(
        "Cannot reach the BeautyNest server. Start it with: npm start (in the backend folder)."
      );
      offline.offline = true;
      throw offline;
    }

    var data = null;
    try {
      data = await res.json();
    } catch (e) {
      data = null;
    }

    if (!res.ok) {
      var err = new Error((data && data.error) || "Request failed (" + res.status + ")");
      err.status = res.status;
      throw err;
    }
    return data;
  }

  var state = { user: null };
  var readyResolve;
  var ready = new Promise(function (resolve) {
    readyResolve = resolve;
  });
  var loadStarted = false;

  /* Logged-in users have their own dashboard, so the "Home" nav button should
   * take them there instead of back to the public home / login page. */
  var ROLE_DASHBOARD = {
    customer: "customer-dashboard.html",
    provider: "provider-dashboard.html",
    admin: "admin-dashboard.html"
  };

  function updateHomeLinks(user) {
    if (!user || !user.role || !ROLE_DASHBOARD[user.role]) return;

    var target = ROLE_DASHBOARD[user.role];
    var links = document.querySelectorAll("a[href]");

    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var label = (link.textContent || "").replace(/\s+/g, " ").trim();
      var isHomeLink =
        label === "Home" ||
        (link.classList && link.classList.contains("home-btn"));

      if (!isHomeLink) continue;

      var href = link.getAttribute("href") || "";
      if (!/(^|\/)(index|home|login)\.html(?:[?#].*)?$/i.test(href)) continue;

      link.setAttribute("href", target);
    }
  }

  function loadSession() {
    if (loadStarted) return ready;
    loadStarted = true;
    return request("/auth/me")
      .then(function (data) {
        state.user = data.user;
        updateHomeLinks(state.user);
        readyResolve(state.user);
        return state.user;
      })
      .catch(function () {
        state.user = null;
        readyResolve(null);
        return null;
      });
  }

  var BN = {
    API_BASE: API_BASE,
    request: request,
    ready: ready,
    loadSession: loadSession,

    get user() {
      return state.user;
    },
    isLoggedIn: function () {
      return !!state.user;
    },

    /* auth */
    register: function (payload) {
      return request("/auth/register", { method: "POST", body: payload }).then(
        function (d) {
          state.user = d.pendingApproval ? null : d.user;
          return d;
        }
      );
    },
    login: function (email, password) {
      return request("/auth/login", {
        method: "POST",
        body: { email: email, password: password }
      }).then(function (d) {
        state.user = d.user;
        updateHomeLinks(state.user);
        return d.user;
      });
    },
    loginWithGoogle: function (credential) {
      return request("/auth/google", { method: "POST", body: { credential: credential } }).then(function (d) {
        state.user = d.user;
        updateHomeLinks(state.user);
        return d.user;
      });
    },
    logout: function () {
      return request("/auth/logout", { method: "POST" })
        .catch(function () {})
        .then(function () {
          state.user = null;
        });
    },

    /* catalogue */
    services: function (category) {
      return request("/services" + (category ? "?category=" + encodeURIComponent(category) : ""));
    },
    providers: function () {
      return request("/providers");
    },
    accessories: function (category) {
      return request("/accessories" + (category ? "?category=" + encodeURIComponent(category) : ""));
    },

    /* cart */
    getCart: function () {
      return request("/cart");
    },
    addToCart: function (item) {
      return request("/cart", { method: "POST", body: item });
    },
    updateCart: function (id, quantity) {
      return request("/cart/" + id, { method: "PUT", body: { quantity: quantity } });
    },
    removeCart: function (id) {
      return request("/cart/" + id, { method: "DELETE" });
    },

    /* wishlist */
    getWishlist: function () {
      return request("/wishlist");
    },
    addToWishlist: function (item) {
      return request("/wishlist", { method: "POST", body: item });
    },
    removeWishlist: function (id) {
      return request("/wishlist/" + id, { method: "DELETE" });
    },

    /* bookings */
    createBooking: function (payload) {
      return request("/bookings", { method: "POST", body: payload });
    },
    myBookings: function () {
      return request("/bookings");
    },
    getBooking: function (code) {
      return request("/bookings/" + encodeURIComponent(code));
    },
    providerBookings: function () {
      return request("/provider/bookings");
    },
    providerProfile: function () {
      return request("/provider/profile");
    },
    saveProviderProfile: function (payload) {
      return request("/provider/profile", { method: "PUT", body: payload });
    },
    notifications: function () {
      return request("/notifications");
    },
    heartbeat: function () {
      return request("/auth/me");
    },
    readNotification: function (id) {
      return request("/notifications/" + id + "/read", { method: "PATCH" });
    },
    setBookingStatus: function (id, status) {
      return request("/provider/bookings/" + id, {
        method: "PATCH",
        body: { status: status }
      });
    },

    /* orders */
    createOrder: function (payload) {
      return request("/orders", { method: "POST", body: payload });
    },
    myOrders: function () {
      return request("/orders");
    },
    getOrder: function (code) {
      return request("/orders/" + encodeURIComponent(code));
    },

    /* payments (demo sandbox gateway) */
    createPayment: function (payload) {
      return request("/payments", { method: "POST", body: payload });
    },
    myPayments: function () {
      return request("/payments");
    },
    getPayment: function (txnId) {
      return request("/payments/" + encodeURIComponent(txnId));
    },

    /* reviews */
    reviews: function () {
      return request("/reviews");
    },
    addReview: function (payload) {
      return request("/reviews", { method: "POST", body: payload });
    },

    /* profile */
    getProfile: function () {
      return request("/profile");
    },
    saveProfile: function (payload) {
      return request("/profile", { method: "PUT", body: payload });
    },

    /* contact */
    sendContact: function (payload) {
      return request("/contact", { method: "POST", body: payload });
    },

    /* quotes */
    createQuote: function (payload) {
      return request("/quotes", { method: "POST", body: payload });
    },
    updateQuote: function (id, status) {
      return request("/quotes/" + id, { method: "PATCH", body: { status: status } });
    },

    /* rewards */
    rewards: function () {
      return request("/rewards");
    },
    earnPoints: function (points) {
      return request("/rewards/earn", { method: "POST", body: { points: points } });
    },
    rewardHistory: function () {
      return request("/rewards/history");
    },
    redeem: function (rewardId) {
      return request("/rewards/redeem", { method: "POST", body: { rewardId: rewardId } });
    },

    /* packages */
    createPackage: function (payload) {
      return request("/packages", { method: "POST", body: payload });
    },
    myPackages: function () {
      return request("/packages");
    },

    /* passes */
    createPass: function (payload) {
      return request("/passes", { method: "POST", body: payload });
    },
    myPasses: function () {
      return request("/passes");
    },

    /* swaps */
    createSwap: function (payload) {
      return request("/swaps", { method: "POST", body: payload });
    },
    mySwaps: function () {
      return request("/swaps");
    },

    /* split payments */
    createSplitPayment: function (payload) {
      return request("/split-payments", { method: "POST", body: payload });
    },
    mySplitPayments: function () {
      return request("/split-payments");
    },

    /* custom designs */
    createDesign: function (payload) {
      return request("/designs", { method: "POST", body: payload });
    },
    myDesigns: function () {
      return request("/designs");
    },

    /* service area */
    checkServiceArea: function (pincode) {
      return request("/service-area?pincode=" + encodeURIComponent(pincode));
    },

    /* calendar & countdown */
    calendar: function () {
      return request("/calendar");
    },
    countdown: function () {
      return request("/countdown");
    },

    /* admin */
    adminSummary: function () {
      return request("/admin/summary");
    },
    adminUsers: function () {
      return request("/admin/users");
    },
    setUserRole: function (id, role) {
      return request("/admin/users/" + id + "/role", {
        method: "PATCH",
        body: { role: role }
      });
    },
    deleteUser: function (id) {
      return request("/admin/users/" + id, { method: "DELETE" });
    },
    adminProviderRequests: function () {
      return request("/admin/provider-requests");
    },
    reviewProviderRequest: function (id, action) {
      return request("/admin/provider-requests/" + id, {
        method: "PATCH",
        body: { action: action }
      });
    },
    adminOrders: function () {
      return request("/admin/orders");
    },
    adminPayments: function () {
      return request("/admin/payments");
    },
    setOrderStatus: function (id, status) {
      return request("/admin/orders/" + id + "/status", {
        method: "PATCH",
        body: { status: status }
      });
    },
    adminMessages: function () {
      return request("/admin/messages");
    },
    deleteMessage: function (id) {
      return request("/admin/messages/" + id, { method: "DELETE" });
    },
    adminReviews: function () {
      return request("/admin/reviews");
    },
    deleteReview: function (id) {
      return request("/admin/reviews/" + id, { method: "DELETE" });
    },
    adminRedemptions: function () {
      return request("/admin/redemptions");
    },
    setAccessoryStock: function (id, stock) {
      return request("/admin/accessories/" + id + "/stock", {
        method: "PATCH",
        body: { stock: stock }
      });
    },
    setServicePrice: function (id, price) {
      return request("/admin/services/" + id + "/price", {
        method: "PATCH",
        body: { price: price }
      });
    }
  };

  global.BN = BN;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadSession);
  } else {
    loadSession();
  }
})(window);
