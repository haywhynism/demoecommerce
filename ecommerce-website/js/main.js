const money = (n) => "$" + n.toFixed(2);
const store = {
  get: (k, d = null) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
function currentUser() {
  return store.get("mono_session", null);
}
function cart() {
  return store.get("mono_cart", []);
}
function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}
function renderNav() {
  document
    .querySelectorAll("[data-cart-count]")
    .forEach(
      (el) => (el.textContent = cart().reduce((s, i) => s + i.quantity, 0)),
    );
  const u = currentUser();
  document.querySelectorAll("[data-auth]").forEach((el) => {
    el.innerHTML = u
      ? `<span class="user-name">Hi, ${escapeHtml(u.name.split(" ")[0])}</span><button class="icon-btn" data-logout>Logout</button>`
      : '<a class="icon-btn auth-login" href="login.html">Sign In</a><a class="icon-btn auth-signup" href="signup.html">Sign Up</a>';
  });
  document.querySelectorAll("[data-logout]").forEach(
    (b) =>
      (b.onclick = () => {
        store.set("mono_session", null);
        toast("You have been logged out");
        setTimeout(() => (location.href = "index.html"), 400);
      }),
  );
}
function escapeHtml(s) {
  return String(s).replace(
    /[&<>'"]/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        c
      ],
  );
}
function navTemplate(active = "") {
  return `<div class="announcement">Free shipping on orders over $150 · Easy 30-day returns</div><nav class="navbar"><div class="container nav-inner"><a class="brand" href="index.html">MONO<i>.</i></a><div class="nav-links" id="nav-links"><a class="${active === "home" ? "active" : ""}" href="index.html">Home</a><a class="${active === "shop" ? "active" : ""}" href="shop.html">Shop</a><a class="${active === "about" ? "active" : ""}" href="about.html">About</a><a class="${active === "contact" ? "active" : ""}" href="contact.html">Contact</a><a class="${active === "orders" ? "active" : ""}" href="orders.html">Orders</a></div><div class="nav-actions"><div class="user-menu" data-auth></div><a class="cart-btn" href="cart.html" aria-label="Cart">🛒<span class="cart-count" data-cart-count>0</span></a><button class="menu-btn" id="menu-btn" aria-label="Menu">☰</button></div></div></nav>`;
}
function footerTemplate() {
  return `<footer class="footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html">MONO.</a><p class="muted">Thoughtful essentials for modern everyday living.</p></div><div><h4>Shop</h4><a href="shop.html">All Products</a><a href="shop.html">New Arrivals</a><a href="shop.html">Accessories</a></div><div><h4>Help</h4><a href="contact.html">Contact</a><a href="orders.html">Order History</a><a href="cart.html">Shopping Cart</a></div><div><h4>Follow</h4><a href="#">Instagram</a><a href="#">Pinterest</a><a href="#">TikTok</a></div></div><div class="footer-bottom"><span>© 2026 MONO. All rights reserved.</span><span>Demo storefront</span></div></div></footer>`;
}
function mountShell(active = "") {
  const app = document.getElementById("app");
  if (app) {
    app.insertAdjacentHTML("afterbegin", navTemplate(active));
    app.insertAdjacentHTML("beforeend", footerTemplate());
  }
  renderNav();
  const menu = document.getElementById("menu-btn"),
    links = document.getElementById("nav-links");
  if (menu && links) menu.onclick = () => links.classList.toggle("open");
}
window.MONO = {
  money,
  store,
  currentUser,
  cart,
  toast,
  renderNav,
  navTemplate,
  footerTemplate,
  mountShell,
  escapeHtml,
};
