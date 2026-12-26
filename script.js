/* ==========================================================================
   BeautyNest front-end controller
   --------------------------------------------------------------------------
   Uses the backend API (window.BN, see api.js) when a user is logged in, and
   falls back to localStorage for guests so every page keeps working even
   without an account.
   ========================================================================== */

/* ----------------------------- catalogue filters -------------------------- */

function filterDesigns(category) {
    const designs = document.querySelectorAll(".design-card");
    designs.forEach(function (design) {
        if (category === "all" || design.classList.contains(category)) {
            design.style.display = "block";
        } else {
            design.style.display = "none";
        }
    });
}

function filterAccessories(category) {
    const accessories = document.querySelectorAll(".accessory-card");
    accessories.forEach(function (item) {
        if (category === "all" || item.classList.contains(category)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

/* ----------------------------- package builder ---------------------------- */

const packageChecks = document.querySelectorAll(".package-check");
const selectedItems = document.getElementById("selectedItems");
const packageTotal = document.getElementById("packageTotal");

function updatePackage() {
    let total = 0;
    let items = [];
    packageChecks.forEach(function (check) {
        if (check.checked) {
            const name = check.dataset.name;
            const price = Number(check.dataset.price);
            total = total + price;
            items.push(name + " - ₹" + price);
        }
    });
    if (selectedItems) {
        selectedItems.innerHTML = items.length === 0 ? "No items selected yet." : items.join("<br>");
    }
    if (packageTotal) {
        packageTotal.textContent = total;
    }
}

packageChecks.forEach(function (check) {
    check.addEventListener("change", updatePackage);
});

/* ==========================================================================
   ACCESSORY STOCK (guest view)
   ========================================================================== */

const accessoryStock =
    JSON.parse(localStorage.getItem("beautyNestStock")) || {
        "Elegant Earrings 1": 3,
        "Elegant Earrings 2": 5,
        "Hair Accessory 1": 4,
        "Designer Bangles 1": 2
    };

/* ==========================================================================
   CART
   ========================================================================== */

let cart = JSON.parse(localStorage.getItem("beautyNestCart")) || [];
let serverCart = [];

function getCartCount() {
    return BN.isLoggedIn()
        ? serverCart.reduce((s, i) => s + i.quantity, 0)
        : cart.reduce((s, i) => s + i.quantity, 0);
}

async function addToCart(name, price) {
    // Out-of-stock guard (guest/local view only)
    if (accessoryStock[name] !== undefined && accessoryStock[name] <= 0) {
        alert("❌ Sorry! This item is out of stock.");
        return;
    }

    if (BN.isLoggedIn()) {
        try {
            await BN.addToCart({ name: name, price: price, quantity: 1 });
        } catch (err) {
            alert(err.message);
            return;
        }
    } else {
        const existingItem = cart.find((item) => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name: name, price: price, quantity: 1 });
        }
        if (accessoryStock[name] !== undefined) {
            accessoryStock[name]--;
            localStorage.setItem("beautyNestStock", JSON.stringify(accessoryStock));
        }
        if (name === "Elegant Earrings 1") {
            const stockMessage = document.getElementById("stock-Earrings1");
            if (stockMessage) {
                stockMessage.textContent =
                    accessoryStock[name] > 0
                        ? "🟠 Only " + accessoryStock[name] + " left!"
                        : "🔴 Out of stock!";
            }
        }
        localStorage.setItem("beautyNestCart", JSON.stringify(cart));
    }

    alert(name + " added to cart!");
    window.location.href = "cart.html";
}

async function displayCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    if (!cartItems || !cartTotal) return;

    let items;

    if (BN.isLoggedIn()) {
        try {
            const data = await BN.getCart();
            serverCart = data.items || [];
        } catch (err) {
            serverCart = [];
        }
        items = serverCart.map((i) => ({
            label: i.name,
            price: i.price,
            quantity: i.quantity
        }));
        cartItems.dataset.server = "1";
    } else {
        items = cart.map((i) => ({
            label: i.name,
            price: i.price,
            quantity: i.quantity
        }));
        cartItems.dataset.server = "0";
    }

    if (items.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "0";
        return;
    }

    let total = 0;
    cartItems.innerHTML = "";
    items.forEach(function (item, index) {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.label}</h3>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Item Total: ₹${itemTotal}</p>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });
    cartTotal.textContent = total;
}

async function removeFromCart(index) {
    if (BN.isLoggedIn()) {
        const item = serverCart[index];
        if (!item) return;
        try {
            await BN.removeCart(item.id);
        } catch (err) {
            alert(err.message);
        }
        await displayCart();
        return;
    }
    cart.splice(index, 1);
    localStorage.setItem("beautyNestCart", JSON.stringify(cart));
    displayCart();
}

/* ==========================================================================
   CHECKOUT
   ========================================================================== */

async function getActiveCartItems() {
    if (BN.isLoggedIn()) {
        const data = await BN.getCart();
        return data.items || [];
    }
    return JSON.parse(localStorage.getItem("beautyNestCart")) || [];
}

async function displayCheckoutTotal() {
    const checkoutTotal = document.getElementById("checkoutTotal");
    if (!checkoutTotal) return;
    let items = [];
    try {
        items = await getActiveCartItems();
    } catch (err) {
        items = [];
    }
    const total = items.reduce((s, i) => s + Number(i.price) * Number(i.quantity || 1), 0);
    checkoutTotal.textContent = total;
}

const checkoutButton = document.getElementById("checkoutBtn");
if (checkoutButton) {
    checkoutButton.addEventListener("click", async function () {
        const items = await getActiveCartItems().catch(() => []);
        if (items.length === 0) {
            alert("Your cart is empty.");
            return;
        }
        window.location.href = "checkout.html";
    });
}

const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
    // Orders are tied to the logged-in account, so prefill the user's details.
    BN.ready.then(async function (user) {
        if (!user) return;
        const nameInput = document.getElementById("customerName");
        const phoneInput = document.getElementById("phone");
        if (nameInput) {
            nameInput.value = user.name || "";
            nameInput.readOnly = true;
        }
        if (phoneInput) {
            phoneInput.value = user.phone || "";
            phoneInput.readOnly = true;
        }
        try {
            const data = await BN.getProfile();
            const profile = (data && data.user) || {};
            const fill = function (id, value) {
                const el = document.getElementById(id);
                if (el && !el.value && value) el.value = value;
            };
            fill("address", profile.address);
            fill("city", profile.city);
            fill("pincode", profile.pincode);
        } catch (err) {
            /* profile is optional */
        }
    });

    checkoutForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!BN.isLoggedIn()) {
            alert("Please log in to place your order.");
            window.location.href = "login.html";
            return;
        }

        const payload = {
            address: (document.getElementById("address") || {}).value || "",
            city: (document.getElementById("city") || {}).value || "",
            pincode: (document.getElementById("pincode") || {}).value || ""
        };

        // Cart items may live in localStorage (items added before logging in).
        // Send them whenever present so the order is never lost.
        const localItems = (JSON.parse(localStorage.getItem("beautyNestCart")) || []).map(
            (i) => ({ name: i.name, price: i.price, quantity: i.quantity })
        );
        if (localItems.length > 0) {
            payload.items = localItems;
        }

        let order = null;
        try {
            const data = await BN.createOrder(payload);
            order = data.order;
        } catch (err) {
            alert(err.message || "Could not place your order.");
            return;
        }

        localStorage.setItem("customerName", order ? order.name : "");
        if (order) {
            localStorage.setItem("latestOrderCode", order.code);
            localStorage.setItem("latestOrderTotal", order.total);
            localStorage.removeItem("beautyNestCart");
        }

        alert("🎉 Your order has been placed successfully!");
        window.location.href = "fake-payment.html";
    });
}

/* ==========================================================================
   ORDER TRACKING
   ========================================================================== */

function renderTracking(order) {
    const completedSteps = ["Placed", "Confirmed", "Preparing", "Out for Delivery", "Delivered"];
    const index = Math.max(0, completedSteps.indexOf(order.status));
    const steps = order.tracking
        ? order.tracking
        : completedSteps.map((step, i) => ({ step: step, completed: i <= index }));

    return `
        <div class="order-box">
            <h2>📦 Order ${order.code}</h2>
            <p><strong>Customer:</strong> ${order.name}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <div class="tracking-steps">
                ${steps
                    .map(
                        (s) =>
                            `<div class="tracking-step ${s.completed ? "completed" : ""}">${
                                s.completed ? "✓" : "○"
                            } ${s.step}</div>`
                    )
                    .join("")}
            </div>
        </div>
    `;
}

async function trackOrder() {
    const orderIdInput = document.getElementById("orderId");
    const result = document.getElementById("trackingResult");
    if (!orderIdInput || !result) return;

    const orderId = orderIdInput.value.trim();
    if (orderId === "") {
        result.innerHTML = "<p>Please enter your Order ID.</p>";
        return;
    }

    try {
        const { order } = await BN.getOrder(orderId);
        result.innerHTML = renderTracking(order);
        return;
    } catch (err) {
        // fall through to booking lookup / demo
    }

    try {
        const { booking } = await BN.getBooking(orderId);
        result.innerHTML = `
            <div class="order-box">
                <h2>💅 Booking ${booking.code}</h2>
                <p><strong>Customer:</strong> ${booking.name}</p>
                <p><strong>Service:</strong> ${booking.service}</p>
                <p><strong>Date:</strong> ${booking.date || "-"}</p>
                <p><strong>Time:</strong> ${booking.time || "-"}</p>
                <p><strong>Status:</strong> ${booking.status}</p>
            </div>
        `;
        return;
    } catch (err) {
        // ignore
    }

    result.innerHTML =
        "<p>❌ Invalid Order ID. No order has been placed with this ID.</p>";
}

/* ==========================================================================
   WISHLIST
   ========================================================================== */

let wishlist = JSON.parse(localStorage.getItem("beautyNestWishlist")) || [];
let serverWishlist = [];

async function addToWishlist(name, price) {
    if (accessoryStock[name] !== undefined && accessoryStock[name] <= 0) {
        alert("❌ Sorry! This item is out of stock.");
        return;
    }

    if (BN.isLoggedIn()) {
        try {
            await BN.addToWishlist({ name: name, price: price });
        } catch (err) {
            alert(err.message);
            return;
        }
    } else {
        const existingItem = wishlist.find((item) => item.name === name);
        if (existingItem) {
            alert("This item is already in your wishlist!");
            return;
        }
        wishlist.push({ name: name, price: price });
        localStorage.setItem("beautyNestWishlist", JSON.stringify(wishlist));
    }

    alert(name + " added to wishlist!");
    displayWishlist();
}

async function displayWishlist() {
    const wishlistItems = document.getElementById("wishlistItems");
    if (!wishlistItems) return;

    let items;
    if (BN.isLoggedIn()) {
        try {
            const data = await BN.getWishlist();
            serverWishlist = data.items || [];
        } catch (err) {
            serverWishlist = [];
        }
        items = serverWishlist;
    } else {
        items = wishlist;
    }

    if (items.length === 0) {
        wishlistItems.innerHTML = "<p>Your wishlist is empty.</p>";
        return;
    }

    wishlistItems.innerHTML = "";
    items.forEach(function (item, index) {
        wishlistItems.innerHTML += `
            <div class="wishlist-card">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <button onclick="addToCart('${item.name}', ${item.price})">🛒 Add to Cart</button>
                <button onclick="removeFromWishlist(${index})">❌ Remove</button>
            </div>
        `;
    });
}

async function removeFromWishlist(index) {
    if (BN.isLoggedIn()) {
        const item = serverWishlist[index];
        if (!item) return;
        try {
            await BN.removeWishlist(item.id);
        } catch (err) {
            alert(err.message);
        }
        await displayWishlist();
        return;
    }
    wishlist.splice(index, 1);
    localStorage.setItem("beautyNestWishlist", JSON.stringify(wishlist));
    displayWishlist();
}

/* ==========================================================================
   BOOKING
   ========================================================================== */

function todayISO() {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
}

async function confirmBooking() {
    const val = (id) => {
        const el = document.getElementById(id);
        return el ? el.value : "";
    };

    // Only a logged-in user with registered details may book.
    if (!BN.isLoggedIn() || !BN.user) {
        alert(
            "Please log in or register first. Only your registered information can be used for a booking."
        );
        window.location.href = "login.html";
        return;
    }

    // Must fill all required fields
    const service = val("service");
    const professional = val("professional");
    const dateStr = String(val("date") || "");
    const timeStr = String(val("time") || "").trim();
    const address = val("address").trim();
    const paymentEl = document.getElementById("paymentInput");
    const payment = paymentEl ? paymentEl.value : (document.querySelector('input[name="payment"]:checked') ? document.querySelector('input[name="payment"]:checked').value : "");

    if (!service) { alert("Please select a service."); return; }
    if (!professional) { alert("Please choose a professional."); return; }
    if (!dateStr) { alert("Please select a booking date."); return; }
    if (!timeStr) { alert("Please select a booking time."); return; }
    if (!address) { alert("Please enter your home address."); return; }
    if (!payment) { alert("Please select payment preference."); return; }

    // The booking page shows demo UPI / debit-card fields for online payments.
    if (payment === "online" && typeof validateFakePayment === "function") {
        const problem = validateFakePayment();
        if (problem) { alert(problem); return; }
    }

    const serviceSelect = document.getElementById("service");
    const price =
        serviceSelect && serviceSelect.selectedIndex >= 0
            ? Number(serviceSelect.options[serviceSelect.selectedIndex].getAttribute("data-price")) || 0
            : 0;

    const payload = {
        name: (BN.user && BN.user.name) || "",
        phone: (BN.user && BN.user.phone) || "",
        service: service,
        professional: professional,
        date: dateStr,
        time: timeStr,
        address: address,
        request: val("request").trim(),
        payment: payment,
        price: price
    };

    let booking = null;
    try {
        const data = await BN.createBooking(payload);
        booking = data.booking;
        localStorage.setItem("latestBookingCode", booking.code);
    } catch (err) {
        alert(err.message);
        return;
    }

    await earnBeautyPoints(20);
    window.location.href = "booking-confirmation.html";
}

/* ==========================================================================
   AUTH
   ========================================================================== */

async function loginUser(event) {
    if (event && typeof event.preventDefault === "function") {
        event.preventDefault();
    }
    const email = (document.getElementById("email") || {}).value || "";
    const password = (document.getElementById("password") || {}).value || "";

    if (email === "" || password === "") {
        alert("Please enter your email and password.");
        return;
    }

    try {
        const user = await BN.login(email, password);
        alert("Login successful! Welcome " + user.name + ".");
        window.location.href =
            user.role === "provider"
                ? "provider-dashboard.html"
                : user.role === "admin"
                ? "admin-dashboard.html"
                : "customer-dashboard.html";
    } catch (err) {
        alert(err.message);
    }
}

async function registerUser(event) {
    event.preventDefault();

    const fullname = ((document.getElementById("fullname") || {}).value || "").trim();
    const email = ((document.getElementById("email") || {}).value || "").trim();
    const phone = ((document.getElementById("phone") || {}).value || "").trim();
    const password = (document.getElementById("password") || {}).value || "";
    const confirm = (document.getElementById("confirmPassword") || {}).value || "";
    const roleInput = document.querySelector('input[name="role"]:checked');
    const role = roleInput ? roleInput.value : "customer";
    const genderInput = document.querySelector('input[name="gender"]:checked');
    const gender = genderInput ? genderInput.value : "";

    if (!/^[A-Za-z\s]+$/.test(fullname)) {
        alert("Name should contain only letters and spaces.");
        return;
    }

    if (!/^[A-Za-z0-9._%+-]+@gmail\.com$/.test(email)) {
        alert("Email address must end with @gmail.com (example: you@gmail.com).");
        const emailInput = document.getElementById("email");
        if (emailInput) emailInput.focus();
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number should contain only 10 digits (0-9).");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match.");
        return;
    }

    try {
        const result = await BN.register({
            name: fullname,
            email: email,
            phone: phone,
            password: password,
            role: role,
            gender: gender
        });

        // Service provider sign-ups must be approved by an admin first.
        if (result && result.pendingApproval) {
            if (typeof window.showProviderRequestSent === "function") {
                window.showProviderRequestSent(result.message);
            } else {
                alert(result.message || "Your service provider request has been sent to the admin.");
                window.location.href = "login.html";
            }
            return;
        }

        const user = (result && result.user) || result;
        alert("Registration successful! 🎉");
        window.location.href =
            user && user.role === "admin"
                ? "admin-dashboard.html"
                : user && user.role === "provider"
                ? "provider-dashboard.html"
                : "customer-dashboard.html";
    } catch (err) {
        alert(err.message);
    }
}

async function logoutUser() {
    try {
        await BN.logout();
    } catch (err) {
        // ignore
    }
    window.location.href = "index.html";
}

/* ==========================================================================
   LOYALTY / BEAUTY POINTS
   ========================================================================== */

let beautyPoints = Number(localStorage.getItem("beautyNestPoints")) || 0;

async function earnBeautyPoints(points) {
    if (BN.isLoggedIn()) {
        try {
            const data = await BN.earnPoints(points);
            beautyPoints = data.points;
        } catch (err) {
            beautyPoints += points;
        }
    } else {
        beautyPoints += points;
        localStorage.setItem("beautyNestPoints", beautyPoints);
    }

    displayBeautyPoints();

    if (!window.__silentReward) {
        alert("✨ You earned " + points + " Beauty Points!");
    }
}

function displayBeautyPoints() {
    const pointsElement = document.getElementById("beautyPoints");
    if (pointsElement) pointsElement.textContent = beautyPoints;
}

async function loadBeautyPoints() {
    if (BN.isLoggedIn()) {
        try {
            const data = await BN.rewards();
            beautyPoints = data.points;
        } catch (err) {
            // keep local
        }
    } else {
        beautyPoints = Number(localStorage.getItem("beautyNestPoints")) || 0;
    }
    displayBeautyPoints();
}

/* ==========================================================================
   CUSTOM DESIGN / SWAP
   ========================================================================== */

function swapDesign() {
    const input = document.getElementById("swapDesignInput");
    const preview = document.getElementById("swapPreview");
    const status = document.getElementById("swapStatus");
    if (!input || !preview || !status) return;

    if (input.files.length === 0) {
        status.textContent = "Please select a new design first.";
        return;
    }
    const file = input.files[0];
    if (!file.type.startsWith("image/")) {
        status.textContent = "Please select an image file.";
        return;
    }
    const reader = new FileReader();
    reader.onload = function (event) {
        preview.src = event.target.result;
        preview.style.display = "block";
        status.textContent = "Your design has been swapped successfully!";
    };
    reader.readAsDataURL(file);
}

/* ==========================================================================
   BOOT
   ========================================================================== */

function refreshStockFromApi() {
    return BN.accessories()
        .then((data) => {
            (data.accessories || []).forEach((acc) => {
                if (acc.stock <= 5) {
                    const el = document.getElementById("stock-" + acc.name.replace(/[^A-Za-z0-9]/g, ""));
                    if (el) {
                        el.textContent =
                            acc.stock > 0 ? "🟠 Only " + acc.stock + " left!" : "🔴 Out of stock!";
                    }
                }
            });
        })
        .catch(() => {});
}

async function boot() {
    if (!window.BN) return;
    await BN.ready;

    await loadBeautyPoints();
    await displayCart();
    await displayWishlist();
    if (document.getElementById("checkoutTotal")) await displayCheckoutTotal();
    refreshStockFromApi();

    // Login form (index.html / login page).
    // Pages also wire onsubmit="loginUser(event)"; loginUser is idempotent,
    // so only attach the listener when the form has no inline handler.
    const loginForm = document.getElementById("loginForm");
    if (loginForm && !loginForm.getAttribute("onsubmit")) {
        loginForm.addEventListener("submit", loginUser);
    }

    // Swap input
    const swapInput = document.getElementById("swapDesignInput");
    if (swapInput) {
        swapInput.addEventListener("change", swapDesign);
    }
}

window.loginUser = loginUser;
window.registerUser = registerUser;
window.logoutUser = logoutUser;
window.confirmBooking = confirmBooking;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.addToWishlist = addToWishlist;
window.removeFromWishlist = removeFromWishlist;
window.displayCart = displayCart;
window.displayWishlist = displayWishlist;
window.trackOrder = trackOrder;
window.earnBeautyPoints = earnBeautyPoints;

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
} else {
    boot();
}
