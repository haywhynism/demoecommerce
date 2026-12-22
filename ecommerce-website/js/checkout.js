document.addEventListener("DOMContentLoaded", () => {
  MONO.mountShell();
  const form = document.getElementById("checkout-form");
  if (!form) return;
  if (!MONO.currentUser()) {
    location.href = "login.html";
    return;
  }
  if (!MONO.cart().length) {
    location.href = "cart.html";
    return;
  }
  const u = MONO.currentUser();
  const name = form.querySelector('[name="name"]'),
    email = form.querySelector('[name="email"]');
  if (name && !name.value) name.value = u.name;
  if (email && !email.value) email.value = u.email;
  const items = MONO.cart(),
    total = items.reduce((sum, i) => {
      const p = MONO_PRODUCTS.find((p) => p.id === i.id);
      return sum + p.price * i.quantity;
    }, 0),
    summary = document.getElementById("checkout-summary");
  summary.innerHTML =
    items
      .map((i) => {
        const p = MONO_PRODUCTS.find((p) => p.id === i.id);
        return `<div class="summary-row"><span>${MONO.escapeHtml(p.name)} × ${i.quantity}</span><strong>${MONO.money(p.price * i.quantity)}</strong></div>`;
      })
      .join("") +
    `<div class="summary-row total"><span>Total</span><span>${MONO.money(total)}</span></div>`;
  form.onsubmit = (e) => {
    e.preventDefault();
    const data = new FormData(form),
      required = ["name", "email", "phone", "address"];
    if (required.some((k) => !String(data.get(k) || "").trim())) {
      document.getElementById("checkout-status").className = "form-error";
      document.getElementById("checkout-status").textContent =
        "Please complete all delivery fields.";
      return;
    }
    const order = {
      number: "MON-" + Date.now().toString().slice(-8),
      date: new Date().toISOString(),
      email: u.email,
      customer: data.get("name"),
      items: items.map((i) => {
        const p = MONO_PRODUCTS.find((p) => p.id === i.id);
        return { ...p, quantity: i.quantity };
      }),
      total,
    };
    const orders = MONO.store.get("mono_orders", []);
    orders.unshift(order);
    MONO.store.set("mono_orders", orders);
    MONO.store.set("mono_cart", []);
    MONO.renderNav();
    document.getElementById("checkout-layout").innerHTML =
      `<div class="confirmation"><div class="confirmation-card"><div class="success-icon">✓</div><h1>Order confirmed</h1><p>Thank you, ${MONO.escapeHtml(order.customer)}. Your demo order has been saved successfully.</p><div class="order-number">Order ${order.number}</div><a class="primary-btn" href="index.html">Return to homepage</a></div></div>`;
  };
});
