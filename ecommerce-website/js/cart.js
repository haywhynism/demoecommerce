function addToCart(id, qty = 1) {
  const u = MONO.currentUser();
  if (!u) {
    MONO.toast("Please sign in or create an account to add items.");
    setTimeout(() => (location.href = "login.html"), 700);
    return;
  }
  const product = MONO_PRODUCTS.find((p) => p.id === String(id));
  if (!product) return;
  const items = MONO.cart(),
    existing = items.find((i) => i.id === product.id);
  if (existing) existing.quantity += qty;
  else items.push({ id: product.id, quantity: qty });
  MONO.store.set("mono_cart", items);
  MONO.renderNav();
  MONO.toast(`${product.name} added to cart`);
}
window.addToCart = addToCart;
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("cart-items");
  if (grid) MONO.mountShell("shop");
  if (!grid) return;
  function render() {
    const items = MONO.cart(),
      products = MONO_PRODUCTS,
      body = document.getElementById("cart-layout");
    if (!items.length) {
      body.innerHTML = `<div class="empty-state"><h2>Your cart is empty</h2><p class="muted">Discover pieces designed for everyday life.</p><a class="primary-btn" href="shop.html">Continue shopping</a></div>`;
      MONO.renderNav();
      return;
    }
    let subtotal = 0;
    grid.innerHTML = items
      .map((i) => {
        const p = products.find((x) => x.id === i.id);
        subtotal += p.price * i.quantity;
        return `<article class="cart-item"><img src="${p.image}" alt="${MONO.escapeHtml(p.name)}"><div><span class="product-category">${p.category}</span><h3>${MONO.escapeHtml(p.name)}</h3><strong>${MONO.money(p.price)}</strong><div class="quantity-row"><div class="qty-control"><button data-dec="${p.id}">−</button><span>${i.quantity}</span><button data-inc="${p.id}">+</button></div></div></div><div class="cart-item-right"><strong>${MONO.money(p.price * i.quantity)}</strong><br><button class="remove-btn" data-remove="${p.id}">Remove</button></div></article>`;
      })
      .join("");
    document.getElementById("subtotal").textContent = MONO.money(subtotal);
    document.getElementById("total").textContent = MONO.money(subtotal);
    MONO.renderNav();
  }
  render();
  grid.onclick = (e) => {
    const dec = e.target.dataset.dec,
      inc = e.target.dataset.inc,
      remove = e.target.dataset.remove,
      items = MONO.cart();
    if (dec || inc || remove) {
      const id = dec || inc || remove,
        i = items.find((x) => x.id === id);
      if (dec && i) {
        i.quantity--;
        if (i.quantity <= 0) items.splice(items.indexOf(i), 1);
      }
      if (inc && i) i.quantity++;
      if (remove && i) items.splice(items.indexOf(i), 1);
      MONO.store.set("mono_cart", items);
      render();
    }
  };
  const checkout = document.getElementById("checkout-link");
  if (checkout)
    checkout.onclick = (e) => {
      if (!MONO.currentUser()) {
        e.preventDefault();
        MONO.toast("Please sign in before checkout");
        setTimeout(() => (location.href = "login.html"), 700);
      } else if (!MONO.cart().length) {
        e.preventDefault();
        MONO.toast("Your cart is empty");
      }
    };
});
